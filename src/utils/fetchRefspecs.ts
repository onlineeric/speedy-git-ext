/** `git config` arguments that list every remote's fetch refspecs, for `parseLocalDestinations`. */
export const FETCH_REFSPEC_CONFIG_ARGS = ['config', '-z', '--get-regexp', '^remote\\..*\\.fetch$'];

/** The same question asked of every checked-out submodule, nested ones included. */
export const SUBMODULE_FETCH_REFSPEC_ARGS = [
  'submodule', '--quiet', 'foreach', '--recursive', "git config -z --get-regexp '^remote\\..*\\.fetch$' || :",
];

/**
 * Per remote, where its refspecs write outside `refs/remotes/`, such as `refs/tags/*`
 * for `+refs/tags/*:refs/tags/*`. Empty for an ordinary remote.
 */
export function parseLocalDestinations(configOutput: string): Map<string, string[]> {
  const destinationsByRemote = new Map<string, string[]>();
  for (const entry of configOutput.split('\0')) {
    // `remote.<name>.fetch\n<refspec>`; a refspec without `:` stores nothing.
    const keyEnd = entry.indexOf('\n');
    if (keyEnd < 0) continue;
    const remote = entry.slice('remote.'.length, keyEnd - '.fetch'.length);
    const destination = entry.slice(keyEnd + 1).split(':')[1] ?? '';
    const destinations = destinationsByRemote.get(remote) ?? [];
    if (destination !== '' && !destination.startsWith('refs/remotes/')) destinations.push(destination);
    destinationsByRemote.set(remote, destinations);
  }
  return destinationsByRemote;
}

/**
 * Whether a refspec destination can be a local branch, as a mirror's `refs/*` or
 * `refs/heads/*` can. Fetching there overwrites commits that were never pushed.
 * A name without `refs/` is one too: git stores it under `refs/heads/`.
 */
function mayWriteLocalBranches(destination: string): boolean {
  const [prefix] = destination.split('*');
  return !destination.startsWith('refs/') || prefix.startsWith('refs/heads/') || 'refs/heads/'.startsWith(prefix);
}

/**
 * The `-c` options that make `git fetch --all` safe to run unasked, one rule per
 * remote so that an unusual one does not cost the others anything: a remote that
 * writes local branches is skipped, one that writes local tags is not pruned
 * (pruning deletes whatever the remote lacks, unpushed tags included), and every
 * other is pruned. Null when git cannot be told to protect a remote.
 */
export function safeFetchAllConfig(destinationsByRemote: Map<string, string[]>): string[] | null {
  const config: string[] = [];
  for (const [remote, destinations] of destinationsByRemote) {
    // `-c` ends the key at the first `=`, so a rule for such a remote is silently lost.
    if (destinations.length > 0 && remote.includes('=')) return null;
    const rule = destinations.some(mayWriteLocalBranches)
      ? 'skipFetchAll=true'
      : `prune=${destinations.length === 0}`;
    config.push('-c', `remote.${remote}.${rule}`);
  }
  return config;
}
