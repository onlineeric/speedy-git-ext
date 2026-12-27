import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthorAvatar } from '../AuthorAvatar';
import { AuthorBadge } from '../AuthorBadge';
import { useGraphStore } from '../../stores/graphStore';

// Read current settings instead of Zustand's SSR initial snapshot.
vi.mock('../../stores/graphStore', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../stores/graphStore')>();
  type State = ReturnType<typeof actual.useGraphStore.getState>;
  return {
    ...actual,
    useGraphStore: Object.assign(
      (selector: (state: State) => unknown) => selector(actual.useGraphStore.getState()),
      actual.useGraphStore,
    ),
  };
});

const EMAIL = 'dev@example.com';
const AVATAR_URL = 'https://avatars.githubusercontent.com/u/1';
const initialState = useGraphStore.getState();

function setAvatarsEnabled(avatarsEnabled: boolean) {
  useGraphStore.setState({
    userSettings: { ...initialState.userSettings, avatarsEnabled },
    gitHubAvatarUrls: { [EMAIL]: AVATAR_URL },
  });
}

describe('AuthorAvatar', () => {
  beforeEach(() => {
    useGraphStore.setState(initialState, true);
  });

  it('renders nothing when avatars are disabled, so no image is requested', () => {
    setAvatarsEnabled(false);
    expect(renderToStaticMarkup(createElement(AuthorAvatar, { author: 'Dev', email: EMAIL }))).toBe('');
  });

  it('keeps the author name in a badge when avatars are disabled', () => {
    setAvatarsEnabled(false);
    const html = renderToStaticMarkup(createElement(AuthorBadge, { name: 'Dev', email: EMAIL }));
    expect(html).toContain('Dev');
    expect(html).not.toContain('<img');
  });

  it('renders the avatar when avatars are enabled', () => {
    setAvatarsEnabled(true);
    expect(renderToStaticMarkup(createElement(AuthorAvatar, { author: 'Dev', email: EMAIL }))).toContain(AVATAR_URL);
  });
});
