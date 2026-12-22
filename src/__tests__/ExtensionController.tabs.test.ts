import type { LogOutputChannel } from 'vscode';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createTelemetryStub } from './telemetryTestStub.js';
import * as vscodeStub from 'vscode';
import { ExtensionController } from '../ExtensionController.js';
import { openWorkingTreeFile } from '../openWorkingTreeFile.js';
import { buildGitShowUriParts } from '../utils/gitShowUri.js';

vi.mock('../openWorkingTreeFile.js', () => ({ openWorkingTreeFile: vi.fn() }));

/**
 * Task 6's routing, with `GraphTab` replaced by a recording stub. The decisions
 * under test are "reveal or create, and on which repo" — none of which needs a
 * real webview panel.
 */
const tabState = vi.hoisted(() => ({
  created: [] as Array<{
    id: string;
    initialRepoPath: string;
    viewColumn: number;
    reveal: ReturnType<typeof vi.fn>;
    setTopLevelRepo: ReturnType<typeof vi.fn>;
    setDisplayedRepo: ReturnType<typeof vi.fn>;
    sendRepoList: ReturnType<typeof vi.fn>;
    open: ReturnType<typeof vi.fn>;
    topLevelRepoPath: string;
    displayedRepoPath: string;
    viewColumnGetter: number | undefined;
  }>,
  whatsNewOffers: 0,
  repos: [] as Array<{ path: string; name: string; displayName: string }>,
  activeRepoPath: '',
  repoListListener: undefined as (() => void) | undefined,
  backgroundFetch: vi.fn().mockResolvedValue(undefined),
  windowStateListener: undefined as ((state: { focused: boolean }) => void) | undefined,
}));

vi.mock('../webview/GraphTab.js', () => ({
  GraphTab: class {
    readonly id: string;
    readonly initialRepoPath: string;
    topLevelRepoPath: string;
    displayedRepoPath: string;
    reveal = vi.fn();
    open = vi.fn(async () => {
      // A real tab offers release notes here; record whether it qualified.
      if (!this.options.shared.whatsNewOfferedThisSession) {
        this.options.shared.whatsNewOfferedThisSession = true;
        tabState.whatsNewOffers += 1;
      }
    });
    setWatcherSubscription = vi.fn();
    setTopLevelRepo = vi.fn(async (repoPath: string) => {
      this.topLevelRepoPath = repoPath;
      this.displayedRepoPath = repoPath;
      return 1;
    });
    setDisplayedRepo = vi.fn(async () => 1);
    sendRepoList = vi.fn();
    sendSettingsData = vi.fn();
    sendPeerActivity = vi.fn();
    postMessage = vi.fn();
    reload = vi.fn().mockResolvedValue(undefined);
    triggerAutoRefresh = vi.fn().mockResolvedValue(undefined);
    dispose = vi.fn();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    constructor(private readonly options: any) {
      this.id = options.id;
      this.initialRepoPath = options.initialRepoPath;
      this.topLevelRepoPath = options.initialRepoPath;
      this.displayedRepoPath = options.initialRepoPath;
      tabState.created.push(this as never);
    }
    visible = true;
    get viewColumn() { return this.options.viewColumn; }
    snapshot(lastActiveSeq: number) {
      return {
        id: this.id,
        topLevelRepoPath: this.topLevelRepoPath,
        displayedRepoPath: this.displayedRepoPath,
        identity: null,
        lastActiveSeq,
      };
    }
  },
}));

vi.mock('../ExtensionServices.js', () => ({
  ExtensionServices: class {
    whatsNewOfferedThisSession = false;
    repoDiscovery = {
      initialize: vi.fn().mockResolvedValue(undefined),
      onDidChangeRepos: vi.fn((listener: () => void) => {
        tabState.repoListListener = listener;
        return { dispose: vi.fn() };
      }),
      getRepos: () => tabState.repos,
      getActiveRepoPath: () => tabState.activeRepoPath,
      setActiveRepo: vi.fn((repoPath: string) => { tabState.activeRepoPath = repoPath; }),
      dispose: vi.fn(),
    };
    watcherHub = {
      onDidDetectChange: vi.fn(() => ({ dispose: vi.fn() })),
      watch: vi.fn().mockResolvedValue({ dispose: vi.fn() }),
    };
    activity = { onDidChange: vi.fn(() => ({ dispose: vi.fn() })) };
    backgroundFetch = { request: tabState.backgroundFetch };
    connectTabs = vi.fn();
    resolveDiffService = vi.fn();
    dispose = vi.fn();
  },
}));

/**
 * The editor's tab groups, reduced to what the split rule reads: which group is
 * focused, what its active tab is, and the two change events.
 */
const editor = vi.hoisted(() => {
  interface TabStub { input?: unknown }
  interface GroupStub { viewColumn: number; tabs: TabStub[]; activeTab?: TabStub }
  type GroupsEvent = { opened: GroupStub[]; closed: GroupStub[]; changed: GroupStub[] };

  const groupListeners: Array<(event: GroupsEvent) => void> = [];
  const tabListeners: Array<() => void> = [];
  const state = {
    all: [] as GroupStub[],
    activeTabGroup: { viewColumn: 1, tabs: [] as TabStub[] } as GroupStub,
  };

  return {
    state,
    reset() {
      groupListeners.length = 0;
      tabListeners.length = 0;
      state.all = [];
      state.activeTabGroup = { viewColumn: 1, tabs: [] };
    },
    /** Focus a group, as VS Code's own events would report it. */
    focus(group: GroupStub) {
      state.activeTabGroup = group;
      if (!state.all.includes(group)) state.all.push(group);
      tabListeners.forEach((listener) => listener());
    },
    fireGroupsOpened(opened: GroupStub[]) {
      state.all.push(...opened);
      groupListeners.forEach((listener) => listener({ opened, closed: [], changed: [] }));
    },
    api: {
      get all() { return state.all; },
      get activeTabGroup() { return state.activeTabGroup; },
      onDidChangeTabGroups: (listener: (event: GroupsEvent) => void) => {
        groupListeners.push(listener);
        return { dispose: vi.fn() };
      },
      onDidChangeTabs: (listener: () => void) => {
        tabListeners.push(listener);
        return { dispose: vi.fn() };
      },
    },
  };
});

/**
 * The workbench's answer to `commands.getCommands()` — the round trip the split
 * fill waits on. Each test decides when "the workbench has caught up".
 */
const workbench = vi.hoisted(() => {
  const pending: Array<() => void> = [];
  return {
    reset() { pending.length = 0; },
    request: () => new Promise<string[]>((resolve) => pending.push(() => resolve([]))),
    answer() { pending.splice(0).forEach((resolve) => resolve()); },
  };
});

vi.mock('vscode', () => ({
  StatusBarAlignment: { Left: 1, Right: 2 },
  ViewColumn: { One: 1, Two: 2, Active: -1 },
  window: {
    createStatusBarItem: vi.fn(() => ({
      text: '', tooltip: '', command: '', show: vi.fn(), hide: vi.fn(), dispose: vi.fn(),
    })),
    onDidChangeActiveTextEditor: vi.fn(() => ({ dispose: vi.fn() })),
    state: { focused: true },
    onDidChangeWindowState: vi.fn((listener: (state: { focused: boolean }) => void) => {
      tabState.windowStateListener = listener;
      return { dispose: vi.fn() };
    }),
    showInformationMessage: vi.fn(),
    showErrorMessage: vi.fn(),
    tabGroups: editor.api,
  },
  commands: { getCommands: vi.fn(() => workbench.request()) },
  TabInputWebview: class {
    constructor(public readonly viewType: string) {}
  },
  workspace: {
    workspaceFolders: [{ uri: { fsPath: '/repos/fallback' } }],
    getConfiguration: vi.fn(() => ({ get: vi.fn((_key: string, fallback?: unknown) => fallback) })),
    onDidChangeConfiguration: vi.fn(() => ({ dispose: vi.fn() })),
  },
  Uri: class {
    static joinPath = vi.fn();
    static from = vi.fn();
    static parse = vi.fn();
    static file = vi.fn();
    constructor(parts: Record<string, string>) { Object.assign(this, parts); }
  },
}));

function createController() {
  const log = { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } as unknown as LogOutputChannel;
  const context = {
    subscriptions: [] as Array<{ dispose: () => void }>,
    globalState: { get: vi.fn(), update: vi.fn().mockResolvedValue(undefined) },
    extensionUri: {},
  } as never;
  const telemetry = createTelemetryStub();
  return { controller: new ExtensionController(context, log, telemetry, 0), telemetry, context };
}

beforeEach(() => {
  tabState.created.length = 0;
  tabState.whatsNewOffers = 0;
  tabState.repos = [
    { path: '/repos/a', name: 'a', displayName: 'a' },
    { path: '/repos/b', name: 'b', displayName: 'b' },
  ];
  tabState.activeRepoPath = '/repos/a';
  tabState.repoListListener = undefined;
  tabState.windowStateListener = undefined;
  tabState.backgroundFetch.mockClear();
  editor.reset();
  workbench.reset();
  vi.mocked(vscodeStub.window.showInformationMessage).mockClear();
});

describe('showGraph', () => {
  it('creates the first graph on the saved default repo', async () => {
    const { controller } = createController();

    await controller.showGraph();

    expect(tabState.created).toHaveLength(1);
    expect(tabState.created[0].initialRepoPath).toBe('/repos/a');
  });

  it('reveals the most recently active graph instead of creating another', async () => {
    const { controller } = createController();
    await controller.showGraph();
    await controller.showGraph();

    expect(tabState.created).toHaveLength(1);
    expect(tabState.created[0].reveal).toHaveBeenCalledOnce();
  });

  it('falls back to the first workspace folder when nothing has been chosen', async () => {
    tabState.activeRepoPath = '';
    const { controller } = createController();

    await controller.showGraph();

    expect(tabState.created[0].initialRepoPath).toBe('/repos/fallback');
  });
});

describe('openWorkingFile', () => {
  const uriOf = (parts: Record<string, string>) =>
    new (vscodeStub.Uri as unknown as new (parts: Record<string, string>) => vscodeStub.Uri)(parts);

  beforeEach(() => {
    vi.mocked(openWorkingTreeFile).mockClear();
  });

  it('opens the file beside the diff, in the repository the diff names, with no graph open', async () => {
    const { controller, telemetry } = createController();

    await controller.openWorkingFile(uriOf({
      scheme: 'git-show',
      ...buildGitShowUriParts({ repoPath: '/repos/b', revision: 'abc1234', filePath: 'src/index.ts', label: 'index.ts' }),
    }));

    expect(openWorkingTreeFile).toHaveBeenCalledWith('/repos/b', 'src/index.ts', { preview: false });
    expect(telemetry.trackUi).toHaveBeenCalledWith({
      kind: 'uiInteraction', surface: 'diffEditor', action: 'openWorkingFile',
    });
  });

  it.each([
    ['no argument', () => undefined],
    ['another scheme', () => uriOf({ scheme: 'file', authority: 'x', query: 'y', fragment: 'repo=z' })],
    ['a URI naming no repository', () => uriOf({ scheme: 'git-show', authority: 'abc1234', query: 'a.ts', fragment: '' })],
  ])('ignores %s', async (_name, makeArgument) => {
    const { controller } = createController();

    await controller.openWorkingFile(makeArgument());

    expect(openWorkingTreeFile).not.toHaveBeenCalled();
  });
});

describe('openForRepo', () => {
  it('reveals a graph whose TOP-LEVEL repo matches, even while it displays a submodule', async () => {
    const { controller } = createController();
    await controller.showGraph();
    tabState.created[0].displayedRepoPath = '/repos/a/sub';

    await controller.openForRepo({ rootUri: { fsPath: '/repos/a' } } as never);

    expect(tabState.created).toHaveLength(1);
    expect(tabState.created[0].reveal).toHaveBeenCalledOnce();
  });

  it('never retargets an existing graph', async () => {
    const { controller } = createController();
    await controller.showGraph();

    await controller.openForRepo({ rootUri: { fsPath: '/repos/a' } } as never);

    expect(tabState.created[0].setTopLevelRepo).not.toHaveBeenCalled();
    expect(tabState.created[0].setDisplayedRepo).not.toHaveBeenCalled();
  });

  it('creates a graph when no open one shows that repository', async () => {
    const { controller } = createController();
    await controller.showGraph();

    await controller.openForRepo({ rootUri: { fsPath: '/repos/b' } } as never);

    expect(tabState.created).toHaveLength(2);
    expect(tabState.created[1].initialRepoPath).toBe('/repos/b');
  });

  it('creates on the SCM-supplied path even when discovery does not list it', async () => {
    const { controller } = createController();

    await controller.openForRepo({ rootUri: { fsPath: '/repos/unlisted' } } as never);

    expect(tabState.created[0].initialRepoPath).toBe('/repos/unlisted');
  });

  it('does nothing for a source control with no root', async () => {
    const { controller } = createController();

    await controller.openForRepo({ rootUri: undefined } as never);

    expect(tabState.created).toHaveLength(0);
  });
});

describe('openNewGraphTab', () => {
  it('seeds from the origin\'s TOP-LEVEL repo, not the submodule it is displaying', async () => {
    const { controller } = createController();
    await controller.showGraph();
    tabState.created[0].displayedRepoPath = '/repos/a/sub';

    await controller.openNewGraphTab('toolbarButton');

    expect(tabState.created).toHaveLength(2);
    expect(tabState.created[1].initialRepoPath).toBe('/repos/a');
  });

  it('opens in the origin\'s editor group', async () => {
    const { controller } = createController();
    await controller.showGraph();

    await controller.openNewGraphTab('toolbarButton');

    expect(tabState.created[1].viewColumn).toBe(tabState.created[0].viewColumn);
  });

  it('permits the same repository in several tabs', async () => {
    const { controller } = createController();
    await controller.showGraph();
    await controller.openNewGraphTab('commandPalette');
    await controller.openNewGraphTab('commandPalette');

    expect(tabState.created.map((tab) => tab.initialRepoPath)).toEqual(['/repos/a', '/repos/a', '/repos/a']);
  });

  it('falls back to the saved default when no graph is open', async () => {
    const { controller } = createController();

    await controller.openNewGraphTab('commandPalette');

    expect(tabState.created[0].initialRepoPath).toBe('/repos/a');
  });
});

describe("What's New", () => {
  it('is offered in the first graph of the session only', async () => {
    const { controller } = createController();
    await controller.showGraph();
    await controller.openNewGraphTab('toolbarButton');
    await controller.openNewGraphTab('toolbarButton');

    expect(tabState.whatsNewOffers).toBe(1);
  });
});

describe('panelOpened telemetry', () => {
  it('is sent on creation, with the bucketed count AFTER this tab registered', async () => {
    const { controller, telemetry } = createController();

    await controller.showGraph();
    await controller.openNewGraphTab('toolbarButton');

    expect(telemetry.sendPanelOpened).toHaveBeenNthCalledWith(1, 'command', '1');
    expect(telemetry.sendPanelOpened).toHaveBeenNthCalledWith(2, 'toolbarButton', '2');
  });

  it('is NOT sent when an existing graph is merely revealed', async () => {
    const { controller, telemetry } = createController();
    await controller.showGraph();
    vi.mocked(telemetry.sendPanelOpened).mockClear();

    await controller.showGraph();
    await controller.openForRepo({ rootUri: { fsPath: '/repos/a' } } as never);

    expect(telemetry.sendPanelOpened).not.toHaveBeenCalled();
  });

  it('records the status bar as its own trigger rather than masquerading as a command', async () => {
    const { controller, telemetry } = createController();

    await controller.showGraph('statusBar');

    expect(telemetry.sendPanelOpened).toHaveBeenCalledWith('statusBar', '1');
  });
});

describe('a repository leaving the workspace', () => {
  /** Discovery resolves asynchronously, so the listener is registered a microtask later. */
  async function withRepoListListener(controller: InstanceType<typeof ExtensionController>) {
    await controller.showGraph();
    await Promise.resolve();
    await Promise.resolve();
    return tabState.repoListListener;
  }

  it('retargets only the tabs that were displaying it', async () => {
    const { controller } = createController();
    const fire = await withRepoListListener(controller);
    await controller.openNewGraphTab('toolbarButton');
    tabState.created[1].topLevelRepoPath = '/repos/b';
    tabState.created[1].displayedRepoPath = '/repos/b';

    tabState.repos = [{ path: '/repos/b', name: 'b', displayName: 'b' }];
    fire?.();
    await Promise.resolve();

    expect(tabState.created[0].setTopLevelRepo).toHaveBeenCalledWith('/repos/b', { userInitiated: false });
    expect(tabState.created[1].setTopLevelRepo).not.toHaveBeenCalled();
  });

  it('catches a tab sitting inside a submodule of the removed repo', async () => {
    const { controller } = createController();
    const fire = await withRepoListListener(controller);
    tabState.created[0].displayedRepoPath = '/repos/a/sub';

    tabState.repos = [{ path: '/repos/b', name: 'b', displayName: 'b' }];
    fire?.();
    await Promise.resolve();

    expect(tabState.created[0].setTopLevelRepo).toHaveBeenCalledWith('/repos/b', { userInitiated: false });
  });

  it('notifies once per removal, not once per affected tab', async () => {
    const { controller } = createController();
    const fire = await withRepoListListener(controller);
    await controller.openNewGraphTab('toolbarButton');

    tabState.repos = [{ path: '/repos/b', name: 'b', displayName: 'b' }];
    fire?.();
    await Promise.resolve();

    expect(vscodeStub.window.showInformationMessage).toHaveBeenCalledOnce();
  });

  it('leaves every tab where it is when no repository remains', async () => {
    const { controller } = createController();
    const fire = await withRepoListListener(controller);

    tabState.repos = [];
    fire?.();
    await Promise.resolve();

    expect(tabState.created[0].setTopLevelRepo).not.toHaveBeenCalled();
    // The selector still empties — the repo list is re-sent.
    expect(tabState.created[0].sendRepoList).toHaveBeenCalled();
  });

  it('re-sends the repo list to unaffected tabs and nothing else', async () => {
    const { controller } = createController();
    const fire = await withRepoListListener(controller);
    tabState.created[0].sendRepoList.mockClear();

    fire?.();
    await Promise.resolve();

    expect(tabState.created[0].sendRepoList).toHaveBeenCalledOnce();
    expect(tabState.created[0].setTopLevelRepo).not.toHaveBeenCalled();
  });
});

describe('splitting a graph editor', () => {
  const graphTab = () => ({ input: new vscodeStub.TabInputWebview('mainThreadWebview-speedyGit') });

  /** Open a graph and leave its group focused, as the user would before splitting. */
  async function graphFocusedInGroupOne(controller: InstanceType<typeof ExtensionController>) {
    await controller.showGraph();
    const tab = graphTab();
    editor.focus({ viewColumn: 1, tabs: [tab], activeTab: tab });
  }

  /** Let the workbench answer and every continuation waiting on it run. */
  async function workbenchAnswers() {
    workbench.answer();
    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  it('fills the empty group the split leaves with another graph on the same repo', async () => {
    const { controller, telemetry } = createController();
    await graphFocusedInGroupOne(controller);

    editor.fireGroupsOpened([{ viewColumn: 2, tabs: [] }]);
    workbench.answer();
    await vi.waitFor(() => expect(tabState.created).toHaveLength(2));

    expect(tabState.created[1].initialRepoPath).toBe('/repos/a');
    expect(tabState.created[1].viewColumn).toBe(2);
    expect(telemetry.sendPanelOpened).toHaveBeenLastCalledWith('splitEditor', '2');
  });

  it('leaves a split of any other editor alone — that one duplicates itself', async () => {
    const { controller } = createController();
    await controller.showGraph();
    const file = { input: { uri: '/repos/a/file.ts' } };
    editor.focus({ viewColumn: 1, tabs: [file], activeTab: file });

    editor.fireGroupsOpened([{ viewColumn: 2, tabs: [file] }]);
    await workbenchAnswers();

    expect(tabState.created).toHaveLength(1);
  });

  it('leaves a new group alone once its editor lands, even after a tick', async () => {
    const { controller } = createController();
    await graphFocusedInGroupOne(controller);

    // A dragged tab or the modal Settings editor: the group is announced empty, its tab follows.
    const opened = { viewColumn: 2, tabs: [] as Array<{ input?: unknown }> };
    editor.fireGroupsOpened([opened]);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(tabState.created).toHaveLength(1);

    opened.tabs.push({ input: { uri: '/repos/a/file.ts' } });
    await workbenchAnswers();

    expect(tabState.created).toHaveLength(1);
  });

  it('still fills a split when the group is empty once the workbench answers', async () => {
    const { controller } = createController();
    await graphFocusedInGroupOne(controller);

    editor.fireGroupsOpened([{ viewColumn: 2, tabs: [] }]);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(tabState.created).toHaveLength(1);

    workbench.answer();
    await vi.waitFor(() => expect(tabState.created).toHaveLength(2));
  });

  it('does not fill a group that closed before the workbench answered', async () => {
    const { controller } = createController();
    await graphFocusedInGroupOne(controller);

    const opened = { viewColumn: 2, tabs: [] as Array<{ input?: unknown }> };
    editor.fireGroupsOpened([opened]);
    editor.state.all = editor.state.all.filter((group) => group !== opened);
    await workbenchAnswers();

    expect(tabState.created).toHaveLength(1);
  });
});

describe('background fetch', () => {
  type TabOptions = { onActivated: (id: string) => void; onDisplayedRepoChanged: (tab: unknown) => void };
  const optionsOf = (tab: unknown) => (tab as { options: TabOptions }).options;

  it('fetches once a new graph has loaded, not while it is still opening', async () => {
    const { controller } = createController();
    const opening = controller.showGraph();
    const [tab] = tabState.created;
    // What the real panel does while it is being created.
    optionsOf(tab).onActivated(tab.id);
    expect(tabState.backgroundFetch).not.toHaveBeenCalled();

    await opening;
    expect(tabState.backgroundFetch.mock.calls).toEqual([['/repos/a']]);
  });

  it('fetches when an open graph is revealed or its editor tab is clicked', async () => {
    const { controller } = createController();
    await controller.showGraph();
    tabState.backgroundFetch.mockClear();

    await controller.showGraph();
    await controller.openForRepo({ rootUri: { fsPath: '/repos/a' } } as never);
    optionsOf(tabState.created[0]).onActivated(tabState.created[0].id);

    expect(tabState.created).toHaveLength(1);
    expect(tabState.backgroundFetch.mock.calls).toEqual([['/repos/a'], ['/repos/a'], ['/repos/a']]);
  });

  it('fetches the repository a graph switched to', async () => {
    const { controller } = createController();
    await controller.showGraph();
    tabState.backgroundFetch.mockClear();

    const [tab] = tabState.created;
    tab.displayedRepoPath = '/repos/b';
    optionsOf(tab).onDisplayedRepoChanged(tab);

    expect(tabState.backgroundFetch.mock.calls).toEqual([['/repos/b']]);
  });

  it('fetches when the window regains focus, for visible graphs only', async () => {
    const { controller } = createController();
    await controller.showGraph();
    await controller.openForRepo({ rootUri: { fsPath: '/repos/b' } } as never);
    (tabState.created[0] as unknown as { visible: boolean }).visible = false;
    tabState.backgroundFetch.mockClear();

    // Still focused: an activity change, not a return to the window.
    tabState.windowStateListener?.({ focused: true });
    tabState.windowStateListener?.({ focused: false });
    expect(tabState.backgroundFetch).not.toHaveBeenCalled();

    tabState.windowStateListener?.({ focused: true });
    expect(tabState.backgroundFetch.mock.calls).toEqual([['/repos/b']]);
  });
});
