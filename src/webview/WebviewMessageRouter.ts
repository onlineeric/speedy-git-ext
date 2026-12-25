import * as vscode from 'vscode';
import type { RequestMessage, ResponseMessage } from '../../shared/messages.js';
import { GIT_ERROR_CODES, GitError, type GitErrorCode } from '../../shared/errors.js';
import { MUTATING_OPERATIONS, TRACKED_OPERATIONS, type TrackedOperation } from '../../shared/telemetry.js';
import type { WebviewRequestContext } from './WebviewRequestContext.js';
import { autolinkHandlers } from './handlers/autolinkHandlers.js';
import { gitSettingsHandlers } from './handlers/gitSettingsHandlers.js';
import { avatarHandlers } from './handlers/avatarHandlers.js';
import { branchHandlers } from './handlers/branchHandlers.js';
import { commitHandlers } from './handlers/commitHandlers.js';
import { compareHandlers } from './handlers/compareHandlers.js';
import { graphDataHandlers } from './handlers/graphDataHandlers.js';
import { historyHandlers } from './handlers/historyHandlers.js';
import { pushFailure, remoteHandlers } from './handlers/remoteHandlers.js';
import { signatureHandlers } from './handlers/signatureHandlers.js';
import { stashHandlers } from './handlers/stashHandlers.js';
import { submoduleHandlers } from './handlers/submoduleHandlers.js';
import { tagHandlers } from './handlers/tagHandlers.js';
import { telemetryHandlers } from './handlers/telemetryHandlers.js';
import { vscodeCommandHandlers } from './handlers/vscodeCommandHandlers.js';
import { workingTreeHandlers } from './handlers/workingTreeHandlers.js';
import { worktreeHandlers } from './handlers/worktreeHandlers.js';

export type RequestHandler<T extends RequestMessage['type']> = (
  message: Extract<RequestMessage, { type: T }>,
  context: WebviewRequestContext,
) => Promise<void>;

export type RequestHandlerMap = {
  [T in RequestMessage['type']]: RequestHandler<T>;
};

export const requestHandlers = {
  ...graphDataHandlers,
  ...branchHandlers,
  ...remoteHandlers,
  ...tagHandlers,
  ...stashHandlers,
  ...historyHandlers,
  ...commitHandlers,
  ...signatureHandlers,
  ...submoduleHandlers,
  ...worktreeHandlers,
  ...workingTreeHandlers,
  ...compareHandlers,
  ...vscodeCommandHandlers,
  ...telemetryHandlers,
  ...avatarHandlers,
  ...autolinkHandlers,
  ...gitSettingsHandlers,
} satisfies RequestHandlerMap;

/**
 * Extract the standardized code from a posted error payload. Reads ONLY
 * `.code` — never `.message`, `.stderr`, or `.command` (FR-005) — and only
 * accepts values from the closed `GitErrorCode` set.
 */
const GIT_ERROR_CODE_SET: ReadonlySet<string> = new Set(GIT_ERROR_CODES);

function extractGitCode(error: unknown): GitErrorCode {
  if (typeof error === 'object' && error !== null) {
    const code = (error as { code?: unknown }).code;
    if (typeof code === 'string' && GIT_ERROR_CODE_SET.has(code)) {
      return code as GitErrorCode;
    }
  }
  return 'UNKNOWN';
}

function classifyFailureResponse(response: ResponseMessage): GitErrorCode | undefined {
  switch (response.type) {
    case 'error':
    case 'compareError':
    case 'checkoutPullFailed':
    case 'headLocationFailed':
      return extractGitCode(response.payload.error);
    case 'pushResult':
      return response.payload.success
        ? undefined
        : extractGitCode({ code: response.payload.errorCode });
    default:
      return undefined;
  }
}

/** Operations that write remote refs, so they must not run beside a background fetch. */
const REMOTE_REF_OPERATIONS: ReadonlySet<RequestMessage['type']> = new Set<RequestMessage['type']>([
  'fetch', 'pull', 'push', 'fastForwardLocalBranch', 'deleteRemoteBranch', 'addRemote', 'removeRemote', 'editRemote',
]);

function isBranchCheckout(
  message: RequestMessage,
): message is Extract<RequestMessage, { type: 'checkoutBranch' | 'stashAndCheckout' }> {
  return message.type === 'checkoutBranch' || message.type === 'stashAndCheckout';
}

function writesRemoteRefs(message: RequestMessage): boolean {
  if (isBranchCheckout(message)) return message.payload.pull === true;
  if (message.type === 'deleteBranch') return message.payload.deleteRemote !== undefined;
  return REMOTE_REF_OPERATIONS.has(message.type);
}

export class WebviewMessageRouter {
  constructor(
    private readonly log: vscode.LogOutputChannel,
    private readonly context: WebviewRequestContext,
  ) {}

  async dispatch(message: RequestMessage): Promise<void> {
    this.log.debug(`Received message: ${message.type}`);
    const handler = requestHandlers[message.type] as RequestHandler<typeof message.type>;

    // Untracked types take the exact pre-existing path — zero added work (FR-002).
    if (!TRACKED_OPERATIONS.has(message.type)) {
      await handler(message, this.context);
      return;
    }

    // Operation telemetry middleware (US1): observe posted responses through a
    // per-dispatch context copy so concurrent dispatches never cross-attribute
    // errors. Handlers post failures rather than throwing (Result pattern), so
    // both generic and domain-specific failure responses are outcome signals.
    // True interim responses (checkoutNeedsStash, deleteBranchNeedsForce, …)
    // still count as success.
    // Peer-tab activity mirroring rides the same wrapper. It is a notice, never
    // a lock: `begin`/`dispose` around one awaited handler call covers even the
    // branch-checkout sequence (stash → checkout → pull → refresh), and the
    // `finally` releases it whether the handler returns, throws, or the tab that
    // started it has since closed.
    const activity = MUTATING_OPERATIONS.has(message.type)
      ? this.context.beginRepoActivity(message.type as TrackedOperation)
      : null;

    const start = performance.now();
    let outcome: 'success' | 'error' = 'success';
    let errorCode: GitErrorCode | undefined;
    const trackedContext: WebviewRequestContext = {
      ...this.context,
      postMessage: (response) => {
        const responseErrorCode = classifyFailureResponse(response);
        if (responseErrorCode !== undefined) {
          outcome = 'error';
          errorCode = responseErrorCode;
        }
        this.context.postMessage(response);
      },
    };

    try {
      if (writesRemoteRefs(message) && !(await this.waitForRemoteRefs(message))) {
        const error = new GitError(
          'The repository changed before the operation started. Nothing was done.', 'OPERATION_IN_PROGRESS',
        );
        trackedContext.postMessage(message.type === 'push' ? pushFailure(error) : { type: 'error', payload: { error } });
        return;
      }
      await handler(message, trackedContext);
    } catch (error) {
      outcome = 'error';
      errorCode = 'UNKNOWN';
      throw error;
    } finally {
      activity?.dispose();
      // Here rather than in the handler, so a refusal or a throw also releases the Fetch button.
      if (message.type === 'fetch') {
        this.context.postMessage({ type: 'fetchFinished', payload: { repoPath: message.payload.repoPath } });
      }
      this.context.telemetry.sendOperation(
        message.type as TrackedOperation,
        outcome,
        performance.now() - start,
        errorCode,
      );
    }
  }

  /**
   * Wait out a background fetch. False when the user switched repository
   * meanwhile: handlers resolve services when they run, so a push would land on
   * the wrong repository. A branch checkout checks its own `repoPath`.
   */
  private async waitForRemoteRefs(message: RequestMessage): Promise<boolean> {
    const services = this.context.services.current();
    await this.context.waitForBackgroundFetch();
    return isBranchCheckout(message) || this.context.services.current() === services;
  }
}
