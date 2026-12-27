import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { UNCOMMITTED_HASH, type CommitDetails, type FileChange, type FileViewMode } from '@shared/types';
import { CommitDetailsPanel } from '../CommitDetailsPanel';
import { useGraphStore } from '../../stores/graphStore';

// Read current state instead of Zustand's SSR initial snapshot.
vi.mock('../../stores/graphStore', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../stores/graphStore')>();
  type State = ReturnType<typeof actual.useGraphStore.getState>;
  return {
    ...actual,
    useGraphStore: Object.assign(
      (selector?: (state: State) => unknown) => selector ? selector(actual.useGraphStore.getState()) : actual.useGraphStore.getState(),
      actual.useGraphStore,
    ),
  };
});
vi.mock('../../rpc/rpcClient', () => ({ rpcClient: {} }));

const initialState = useGraphStore.getState();
beforeEach(() => useGraphStore.setState(initialState, true));

const staged: FileChange[] = [{ path: 'src/staged.ts', status: 'modified', stageState: 'staged' }];
const conflicted: FileChange[] = [{ path: 'src/conflict.ts', status: 'modified', stageState: 'conflicted' }];
const unstaged: FileChange[] = [
  { path: 'root.ts', status: 'modified', stageState: 'unstaged' },
  { path: 'src/deep/nested.ts', status: 'untracked', stageState: 'unstaged' },
];

function renderPanel(fileViewMode: FileViewMode, hash: string, files: FileChange[]): string {
  const commitDetails: CommitDetails = {
    hash,
    abbreviatedHash: hash.slice(0, 7),
    parents: ['b'.repeat(40)],
    author: 'A', authorEmail: 'a@example.com', authorDate: 0,
    committer: 'A', committerEmail: 'a@example.com', committerDate: 0,
    subject: 'Subject', body: '',
    files,
    stats: { additions: 0, deletions: 0 },
  };
  useGraphStore.setState({ commitDetails, detailsPanelOpen: true, fileViewMode });
  return renderToStaticMarkup(createElement(CommitDetailsPanel));
}

const countButtons = (html: string, title: string) => html.split(`title="${title}"`).length - 1;

describe.each<FileViewMode>(['list', 'tree'])('CommitDetailsPanel file actions in %s view', (mode) => {
  it('offers Discard changes on every unstaged file, and only on those', () => {
    useGraphStore.setState({
      uncommittedStagedFiles: staged,
      uncommittedUnstagedFiles: unstaged,
      uncommittedConflictFiles: conflicted,
    });

    const html = renderPanel(mode, UNCOMMITTED_HASH, [...conflicted, ...staged, ...unstaged]);

    expect(countButtons(html, 'Stage file')).toBe(unstaged.length);
    expect(countButtons(html, 'Unstage file')).toBe(staged.length);
    expect(countButtons(html, 'Discard changes')).toBe(unstaged.length);
  });

  it('never offers Discard changes on a commit', () => {
    const html = renderPanel(mode, 'a'.repeat(40), [{ path: 'src/file.ts', status: 'modified' }]);

    expect(html).toContain('file.ts');
    expect(countButtons(html, 'Discard changes')).toBe(0);
  });
});
