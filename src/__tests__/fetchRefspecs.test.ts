import { describe, expect, it } from 'vitest';
import { parseLocalDestinations, safeFetchAllConfig } from '../utils/fetchRefspecs.js';

const entry = (remote: string, refspec: string) => `remote.${remote}.fetch\n${refspec}\0`;
const configFor = (...entries: string[]) => safeFetchAllConfig(parseLocalDestinations(entries.join('')));

describe('safeFetchAllConfig', () => {
  it('gives each remote its own rule, so an unusual one costs the others nothing', () => {
    expect(configFor(
      entry('origin', '+refs/heads/*:refs/remotes/origin/*'),
      entry('my.fork', '+refs/heads/*:refs/remotes/my.fork/*'),
      entry('my.fork', '+refs/tags/*:refs/tags/*'),
      entry('backup', '+refs/*:refs/*'),
    )).toEqual([
      '-c', 'remote.origin.prune=true',
      '-c', 'remote.my.fork.prune=false',
      '-c', 'remote.backup.skipFetchAll=true',
    ]);
  });

  it.each(['+refs/*:refs/*', '+refs/heads/*:refs/heads/*', 'main:main', 'main:refs/heads/copy'])(
    'skips a remote whose %s would move local branches', (refspec) => {
      expect(configFor(entry('origin', refspec))).toEqual(['-c', 'remote.origin.skipFetchAll=true']);
    },
  );

  it('still prunes with refspecs that store nothing locally', () => {
    expect(configFor(entry('origin', 'refs/heads/main'), entry('origin', '^refs/heads/wip/*')))
      .toEqual(['-c', 'remote.origin.prune=true']);
  });

  it('refuses when `-c` cannot name a remote that needs protecting', () => {
    expect(configFor(entry('a=b', '+refs/tags/*:refs/tags/*'))).toBeNull();
    expect(configFor(entry('a=b', '+refs/heads/*:refs/remotes/a=b/*'))).not.toBeNull();
  });
});
