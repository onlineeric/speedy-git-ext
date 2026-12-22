import * as vscode from 'vscode';
import type { CommitsResult } from '../../services/GitLogService.js';
import { growBatchForTarget, UNCOMMITTED_HASH } from '../../../shared/types.js';
import type { RequestHandlerMap } from '../WebviewMessageRouter.js';
import { postUncommittedCommitDetails } from './workingTreeHandlers.js';

export const graphDataHandlers = {
  getAuthors: async (message, context) => {
    const { repoPath } = message.payload;
    // Answering for a repo no longer displayed would file its authors under another's path.
    if (repoPath !== context.runtime.currentRepoPath) {
      context.postMessage({ type: 'authorListFailed', payload: { repoPath } });
      return;
    }
    const { gitLogService } = context.services.current();
    try {
      const result = await gitLogService.getAuthors();
      if (result.success) {
        context.postMessage({ type: 'authorList', payload: { repoPath, authors: result.value } });
      } else {
        context.postMessage({ type: 'authorListFailed', payload: { repoPath, error: result.error } });
      }
    } catch (error) {
      // Still end the webview's in-flight mark, or the repo reads "Loading..."
      // and refuses every later scan for the rest of the session.
      context.postMessage({ type: 'authorListFailed', payload: { repoPath } });
      throw error;
    }
  },

  // Its own request, not part of `getAuthors`: reading one config value takes
  // milliseconds, so "Me" need not wait for the full-history author scan (#221).
  getCurrentUserEmail: async (message, context) => {
    const { repoPath } = message.payload;
    // Same guard as `getAuthors`: never file one repo's email under another's path.
    if (repoPath !== context.runtime.currentRepoPath) return;
    const result = await context.services.current().gitLogService.getCurrentUserEmail();
    context.postMessage({ type: 'currentUserEmail', payload: { repoPath, email: result.success ? result.value : null } });
  },

  getCommits: async (message, context) => {
    if (message.payload.filters) {
      context.runtime.currentFilters = { maxCount: context.runtime.currentFilters.maxCount, ...message.payload.filters };
      context.refreshCoordinator.onFiltersChanged();
    }
    context.postMessage({ type: 'loading', payload: { loading: true } });
    const { loadedCommits, fetchGeneration } = context.runtime;
    const batchSize = context.getBatchSize();
    const result = await context.services.current().gitLogService.getCommits({ ...message.payload.filters, maxCount: batchSize });
    if (result.success) {
      if (fetchGeneration === context.runtime.fetchGeneration) {
        loadedCommits.replace(message.payload.filters ?? {}, result.value.commits);
      }
      context.postMessage({
        type: 'commits',
        payload: {
          commits: result.value.commits,
          totalLoadedWithoutFilter: result.value.totalLoadedWithoutFilter,
        },
      });
    } else {
      context.postMessage({ type: 'error', payload: { error: result.error } });
    }
    context.postMessage({ type: 'loading', payload: { loading: false } });
  },

  loadMoreCommits: async (message, context) => {
    const batchSize = context.getBatchSize();
    const { skip, generation, filters, targetIndex } = message.payload;
    const { loadedCommits, fetchGeneration } = context.runtime;
    // The webview keeps requesting until the target is loaded; see growBatchForTarget.
    const maxCount = growBatchForTarget(batchSize, skip, targetIndex);
    const result = await context.services.current().gitLogService.getCommits({ ...filters, maxCount, skip });
    const postAppended = (value: CommitsResult) => {
      if (fetchGeneration === context.runtime.fetchGeneration) loadedCommits.append(filters, skip, value.commits);
      context.postMessage({
        type: 'commitsAppended',
        payload: {
          commits: value.commits,
          hasMore: value.commits.length >= maxCount,
          generation,
          totalLoadedWithoutFilter: value.totalLoadedWithoutFilter,
        },
      });
    };
    if (result.success) {
      postAppended(result.value);
    } else {
      context.postMessage({ type: 'prefetchError', payload: { error: result.error } });
      vscode.window.showErrorMessage('Failed to load commits', 'Retry').then(async (choice) => {
        if (choice !== 'Retry') return;
        const retryResult = await context.services.current().gitLogService.getCommits({ ...filters, maxCount, skip });
        if (retryResult.success) {
          postAppended(retryResult.value);
        } else {
          context.postMessage({ type: 'prefetchError', payload: { error: retryResult.error } });
        }
      });
    }
  },

  locateHead: async (message, context) => {
    const gitLogService = context.services.current().gitLogService;

    const { targetHash } = message.payload;
    if (targetHash) {
      const positionResult = await gitLogService.getCommitPosition(targetHash, message.payload.filters);
      context.postMessage(positionResult.success
        ? { type: 'headLocation', payload: { hash: targetHash, index: positionResult.value } }
        : { type: 'headLocationFailed', payload: { error: positionResult.error } });
      return;
    }

    const headResult = await gitLogService.getHeadCommitHash();
    if (!headResult.success) {
      // Unresolvable HEAD (e.g. unborn branch in a fresh repo) is a normal
      // state, not a git failure — let the webview show a friendly notice.
      context.postMessage({ type: 'headLocation', payload: { hash: null, index: -1 } });
      return;
    }

    // Fast path: the webview already displays this exact commit as HEAD, and
    // `rev-parse` just confirmed it against the repository. Its row position is
    // known client-side, so the log walk below would be pure overhead — and on
    // a large repository that walk dominates the whole click.
    if (headResult.value === message.payload.displayedHeadHash) {
      context.postMessage({ type: 'headLocation', payload: { hash: headResult.value, index: null } });
      return;
    }

    const positionResult = await gitLogService.getCommitPosition(headResult.value, message.payload.filters);
    if (!positionResult.success) {
      context.postMessage({ type: 'headLocationFailed', payload: { error: positionResult.error } });
      return;
    }

    context.postMessage({
      type: 'headLocation',
      payload: { hash: headResult.value, index: positionResult.value },
    });
  },

  getCommitsByHash: async (message, context) => {
    const { requestId, hashes } = message.payload;
    const result = await context.services.current().gitLogService.getCommitsByHash(hashes);
    context.postMessage({
      type: 'commitsByHash',
      payload: result.success ? { requestId, commits: result.value } : { requestId, commits: [], failed: true },
    });
  },

  getBranches: async (_message, context) => {
    const result = await context.services.current().gitLogService.getBranches();
    if (result.success) {
      context.postMessage({ type: 'branches', payload: { branches: result.value } });
    } else {
      context.postMessage({ type: 'error', payload: { error: result.error } });
    }
  },

  getCommitDetails: async (message, context) => {
    if (message.payload.hash === UNCOMMITTED_HASH) {
      await postUncommittedCommitDetails(context);
      return;
    }

    const result = await context.services.current().gitDiffService.getCommitDetails(message.payload.hash);
    if (result.success) {
      context.postMessage({ type: 'commitDetails', payload: { details: result.value } });
    } else {
      context.postMessage({ type: 'error', payload: { error: result.error } });
    }
  },

  getContainingBranches: async (message, context) => {
    const result = await context.services.current().gitLogService.getContainingBranches(message.payload.hash);
    context.postMessage({
      type: 'containingBranches',
      payload: {
        hash: message.payload.hash,
        branches: result.success ? result.value : [],
        status: result.success ? 'loaded' : 'error',
      },
    });
  },

  refresh: async (message, context) => {
    if (message.payload.filters) {
      context.runtime.currentFilters = { maxCount: context.runtime.currentFilters.maxCount, ...message.payload.filters };
    }
    await context.refreshCoordinator.reload(message.payload.filters);
  },
} satisfies Pick<
  RequestHandlerMap,
  | 'getAuthors'
  | 'getCurrentUserEmail'
  | 'getCommits'
  | 'loadMoreCommits'
  | 'locateHead'
  | 'getCommitsByHash'
  | 'getBranches'
  | 'getCommitDetails'
  | 'getContainingBranches'
  | 'refresh'
>;
