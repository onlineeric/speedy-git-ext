import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const HOUR_SECONDS = 3600;

/** @typedef {{ name: string, email: string, signs?: boolean }} Person */

/** A Git repository whose commits are written by made-up people at chosen times. */
export class DemoRepo {
  /** @param {string} path */
  constructor(path) {
    this.path = path;
  }

  /** @param {string} path @param {Person} owner */
  static create(path, owner) {
    mkdirSync(path, { recursive: true });
    execFileSync('git', ['init', '--quiet', '--initial-branch=main', path]);
    return DemoRepo.open(path, owner);
  }

  /** @param {string} path @param {Person} owner */
  static open(path, owner) {
    const repo = new DemoRepo(path);
    repo.git('config', 'user.name', owner.name);
    repo.git('config', 'user.email', owner.email);
    return repo;
  }

  /** @param {string[]} args */
  git(...args) {
    return this.#run(args);
  }

  /** Make commits by people with `signs` verifiable. */
  useSshSigning({ publicKeyPath, allowedSignersPath }) {
    this.git('config', 'gpg.format', 'ssh');
    // Set locally, so a signing program configured on the machine is never used.
    this.git('config', 'gpg.ssh.program', '/usr/bin/ssh-keygen');
    this.git('config', 'user.signingkey', publicKeyPath);
    this.git('config', 'gpg.ssh.allowedSignersFile', allowedSignersPath);
  }

  write(file, content) {
    this.#writeWith(writeFileSync, file, content);
  }

  append(file, content) {
    this.#writeWith(appendFileSync, file, content);
  }

  /** Append to each file and commit. @param {{ by: Person, hoursAgo: number, message: string, files: Record<string, string> }} commit */
  commit({ by, hoursAgo, message, files }) {
    for (const [file, content] of Object.entries(files)) this.append(file, content);
    this.git('add', '--all');
    this.#run(['commit', ...signFlag(by), '--message', message], identity(by, hoursAgo));
  }

  /**
   * Add an empty commit to a branch without checking it out, and create the branch if needed.
   * `signingKey` signs it with another key than the repository's. `authoredHoursAgo` gives it an older author date,
   * as after a rebase.
   */
  commitTo(branch, { by, hoursAgo, message, start = 'HEAD', signingKey, authoredHoursAgo = hoursAgo }) {
    const parent = this.#has(branch) ? branch : start;
    const sign = signingKey ? [`--gpg-sign=${signingKey}`] : signFlag(by);
    const hash = this.#run(
      ['commit-tree', `${parent}^{tree}`, '-p', parent, ...sign, '-m', message],
      identity(by, hoursAgo, authoredHoursAgo),
    );
    this.git('update-ref', `refs/heads/${branch}`, hash);
    return hash;
  }

  /** Add empty commits to a branch on the remote only, as if somebody else had pushed them. */
  commitToRemote(branch, commits) {
    const temporary = `pushed-by-others/${branch}`;
    for (const commit of commits) this.commitTo(temporary, { ...commit, start: `origin/${branch}` });
    this.git('push', '--quiet', 'origin', `${temporary}:${branch}`);
    this.git('branch', '--quiet', '-D', temporary);
  }

  merge({ by, hoursAgo, branch }) {
    const message = `Merge branch '${branch}'`;
    this.#run(['merge', '--no-ff', ...signFlag(by), '--message', message, branch], identity(by, hoursAgo));
  }

  tag({ by, hoursAgo, name, message }) {
    this.#run(['tag', '--annotate', name, '--message', message], identity(by, hoursAgo));
  }

  stash({ by, hoursAgo, message }) {
    this.git('add', '--all');
    this.#run(['stash', 'push', '--message', message], identity(by, hoursAgo));
  }

  /** Leave clean files, for commands that need them. */
  stashUnfinishedWork() {
    this.git('stash', 'push', '--include-untracked', '--message', 'Unfinished work');
  }

  switchTo(branch) {
    this.git('switch', '--quiet', branch);
  }

  createBranch(branch) {
    this.git('switch', '--quiet', '--create', branch);
  }

  #has(branch) {
    return this.git('for-each-ref', `refs/heads/${branch}`) !== '';
  }

  #writeWith(writer, file, content) {
    const target = join(this.path, file);
    mkdirSync(dirname(target), { recursive: true });
    writer(target, content);
  }

  #run(args, env = {}) {
    return execFileSync('git', args, {
      cwd: this.path,
      encoding: 'utf8',
      env: { ...process.env, ...env },
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  }
}

function signFlag(person) {
  return person.signs ? ['--gpg-sign'] : [];
}

function identity(person, hoursAgo, authoredHoursAgo = hoursAgo) {
  const date = (hours) => `${Math.floor(Date.now() / 1000 - hours * HOUR_SECONDS)} +0000`;
  return {
    GIT_AUTHOR_NAME: person.name,
    GIT_AUTHOR_EMAIL: person.email,
    GIT_AUTHOR_DATE: date(authoredHoursAgo),
    GIT_COMMITTER_NAME: person.name,
    GIT_COMMITTER_EMAIL: person.email,
    GIT_COMMITTER_DATE: date(hoursAgo),
  };
}
