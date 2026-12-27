/** The home page's words and pictures, shared by every style. */
import compareDark from '../assets/manual/home/compare-dark.png';
import compareLight from '../assets/manual/home/compare-light.png';
import graphDark from '../assets/manual/home/graph-dark.png';
import graphLight from '../assets/manual/home/graph-light.png';
import historyDark from '../assets/manual/home/history-menu-dark.png';
import historyLight from '../assets/manual/home/history-menu-light.png';
import searchDark from '../assets/manual/home/search-dark.png';
import searchLight from '../assets/manual/home/search-light.png';
import worktreesDark from '../assets/manual/home/worktrees-dark.png';
import worktreesLight from '../assets/manual/home/worktrees-light.png';

export const links = {
  marketplace: 'https://marketplace.visualstudio.com/items?itemName=onlineeric.speedy-git-ext',
  openVsx: 'https://open-vsx.org/extension/onlineeric/speedy-git-ext',
  repository: 'https://github.com/onlineeric/speedy-git-ext',
  manual: '/manual/getting-started/',
  changelog: '/changelog/',
};

export const hero = {
  title: 'See your whole Git history, fast',
  summary: 'A Git graph, history editor and worktree manager for VS Code and Cursor.',
  image: { light: graphLight, dark: graphDark, alt: 'The Speedy Git graph of a sample repository' },
};

export const highlights = [
  { title: 'Fast on large repositories', text: 'Only the rows you see are drawn, and commits load in batches, so long histories stay responsive.' },
  { title: 'See the command first', text: 'The main dialogs show the exact Git command before you run it.' },
  { title: 'One branch, one folder', text: 'Create, open and remove worktrees without switching your main checkout.' },
];

/** Add a feature here and every page section picks it up. */
export const features = [
  {
    id: 'search',
    title: 'Search and filter',
    text: 'Search messages, hashes, authors, branches and tags. Then narrow the graph by branch, author or commit date.',
    image: { light: searchLight, dark: searchDark, alt: 'Searching commits' },
  },
  {
    id: 'compare',
    title: 'Compare',
    text: 'Pick any two commits, branches or tags, or your working tree, and see what changed between them.',
    image: { light: compareLight, dark: compareDark, alt: 'Comparing a tag with a branch' },
  },
  {
    id: 'history',
    title: 'Edit history',
    text: 'Rebase, amend, fixup, cherry-pick, revert, reset or drop a commit from its right-click menu.',
    image: { light: historyLight, dark: historyDark, alt: 'The right-click menu of a commit' },
  },
  {
    id: 'worktrees',
    title: 'Worktrees',
    text: 'Work on several branches at the same time, each in its own folder and editor window.',
    image: { light: worktreesLight, dark: worktreesDark, alt: 'The list of worktrees' },
  },
];
