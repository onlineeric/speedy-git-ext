import { cpSync } from 'node:fs';
import { join } from 'node:path';
import { alice, bob, carol, david } from './people.mjs';
import { DemoRepo } from './repo.mjs';

/**
 * The main demo repository: a small `test-repo` made by the generators in `scripts/`, with its two
 * submodules, and recent work on top. The recent work holds one example of everything the manual
 * shows: merges, tags, local, remote-only and published branches, unpushed commits, a stash, a
 * linked worktree and staged, changed and untracked files.
 *
 * `feature/checkout-flow` and `main` both extend README.md, so combining them
 * produces a real conflict for the conflict chapters.
 */
export function createTestRepo({ generatedPath, path, remotePath, signing }) {
  cpSync(generatedPath, path, { recursive: true, verbatimSymlinks: true });
  const repo = DemoRepo.open(path, alice);
  repo.useSshSigning(signing);

  addSharedHistory(repo);
  publish(repo, remotePath);
  addUnpushedCommits(repo);
  addStash(repo);
  addWorktree(repo);
  addUncommittedChanges(repo);
}

function addSharedHistory(repo) {
  repo.commit({ by: alice, hoursAgo: 160, message: 'Add project README', files: {
    'README.md': '# Test repo\n\nA small web shop.\n',
    'src/index.js': js('startApp'),
    '.gitignore': '.env\nnode_modules/\n',
  } });
  repo.commit({ by: carol, hoursAgo: 140, message: 'Add base styles and layout', files: {
    'src/styles/base.css': css('body', 'margin: 0'),
    'src/styles/layout.css': css('.page', 'max-width: 960px'),
  } });
  repo.tag({ by: alice, hoursAgo: 139, name: 'v1.0.0', message: 'Release v1.0.0' });

  repo.createBranch('feature/cart');
  repo.commit({ by: bob, hoursAgo: 130, message: 'Add shopping cart model', files: { 'src/cart/model.js': js('createCart') } });
  repo.commit({ by: bob, hoursAgo: 124, message: 'Show cart total in header', files: {
    'src/cart/header.js': js('cartTotal'),
    'src/index.js': js('mountHeader'),
  } });
  repo.switchTo('main');
  repo.commit({ by: david, hoursAgo: 120, message: 'Fix price rounding for sale items (TASK-101)', files: { 'src/catalogue/price.js': js('roundPrice') } });
  repo.merge({ by: alice, hoursAgo: 116, branch: 'feature/cart' });

  repo.createBranch('feature/search');
  repo.commit({ by: carol, hoursAgo: 106, message: 'Add search box to the header', files: { 'src/search/box.js': js('searchBox') } });
  repo.commit({ by: carol, hoursAgo: 99, message: 'Rank search results by popularity', files: { 'src/search/rank.js': js('rankResults') } });
  repo.switchTo('main');
  repo.commit({ by: david, hoursAgo: 95, message: 'Add unit tests for cart totals', files: { 'test/cart.test.js': js('testCart') } });
  repo.commit({ by: alice, hoursAgo: 90, message: 'Update README with setup steps', files: { 'README.md': '\n## Setup\n\nRun `npm install`.\n' } });
  repo.switchTo('feature/search');
  repo.commit({ by: carol, hoursAgo: 86, message: 'Highlight matching words in results (TASK-118)', files: { 'src/search/highlight.js': js('highlight') } });
  repo.switchTo('main');
  repo.merge({ by: alice, hoursAgo: 80, branch: 'feature/search' });
  repo.tag({ by: alice, hoursAgo: 79, name: 'v1.1.0', message: 'Release v1.1.0' });

  repo.createBranch('release/1.1');
  repo.commit({ by: david, hoursAgo: 74, message: 'Pin dependency versions for release', files: { 'package-lock.json': '{\n  "lockfileVersion": 3\n}\n' } });
  repo.switchTo('main');
  repo.createBranch('feature/checkout-flow');
  repo.commit({ by: bob, hoursAgo: 66, message: 'Add checkout address form', files: {
    'src/checkout/address.js': js('addressForm'),
    'README.md': '\n## Checkout\n\nAddress, payment, then confirm.\n',
  } });
  repo.commit({ by: bob, hoursAgo: 58, message: 'Validate postcode by country (TASK-124)', files: { 'src/checkout/validate.js': js('validatePostcode') } });
  repo.switchTo('main');
  repo.commit({ by: carol, hoursAgo: 52, message: 'Improve color contrast on buttons', files: { 'src/styles/buttons.css': css('.button', 'color: #fff') } });
  repo.commit({ by: david, hoursAgo: 46, message: 'Cache product images for faster loading', files: { 'src/catalogue/images.js': js('cacheImage') } });
  repo.switchTo('feature/checkout-flow');
  repo.commit({ by: bob, hoursAgo: 40, message: 'Add payment summary step', files: { 'src/checkout/summary.js': js('paymentSummary') } });
  repo.switchTo('main');
  repo.createBranch('fix/login-redirect');
  repo.commit({ by: david, hoursAgo: 32, message: 'Fix redirect loop after login (TASK-130)', files: { 'src/auth/redirect.js': js('redirectAfterLogin') } });
  repo.switchTo('main');
  repo.createBranch('feature/wishlist');
  repo.commit({ by: carol, hoursAgo: 26, message: 'Add wishlist button to product card', files: { 'src/wishlist/button.js': js('wishlistButton') } });
  repo.switchTo('main');
}

/** Leaves `feature/wishlist` on the remote only and `feature/cart` local only. */
function publish(repo, remotePath) {
  repo.git('clone', '--quiet', '--bare', repo.path, remotePath);
  repo.git('remote', 'add', 'origin', remotePath);
  repo.git('fetch', '--quiet', 'origin');
  for (const branch of ['main', 'feature/checkout-flow', 'release/1.1', 'fix/login-redirect']) {
    repo.git('branch', '--quiet', `--set-upstream-to=origin/${branch}`, branch);
  }
  repo.git('push', '--quiet', 'origin', '--delete', 'feature/cart', 'feature/search');
  repo.git('branch', '--quiet', '-D', 'feature/wishlist', 'feature/search');
}

function addUnpushedCommits(repo) {
  repo.commit({ by: alice, hoursAgo: 14, message: 'Add newsletter sign-up form', files: { 'src/newsletter/form.js': js('newsletterForm') } });
  repo.commit({ by: alice, hoursAgo: 8, message: 'Send welcome email after sign-up', files: { 'src/newsletter/email.js': js('welcomeEmail') } });
  repo.commit({
    by: alice,
    hoursAgo: 3,
    message: [
      'Document newsletter settings',
      'Explains the new environment variables:',
      '- `NEWSLETTER_API_URL`\n- `NEWSLETTER_LIST_ID`',
      'Refs TASK-142',
    ].join('\n\n'),
    files: {
      'docs/newsletter.md': '# Newsletter\n\nSettings for the sign-up form.\n',
      'src/newsletter/form.js': js('submitForm'),
      'README.md': '\n## Newsletter\n\nSee docs/newsletter.md.\n',
    },
  });
}

function addStash(repo) {
  repo.write('src/catalogue/sort.js', js('sortByPrice'));
  repo.stash({ by: alice, hoursAgo: 0.7, message: 'Try sorting products by price' });
}

function addWorktree(repo) {
  const branch = 'fix/login-redirect';
  repo.git('worktree', 'add', '--quiet', join(`${repo.path}.worktrees`, branch), branch);
}

function addUncommittedChanges(repo) {
  repo.append('src/newsletter/form.js', js('validateEmail', 'Check the address before sending'));
  repo.git('add', 'src/newsletter/form.js');
  repo.append('src/newsletter/email.js', '// TODO: translate the subject line\n');
  repo.append('src/styles/base.css', css('a', 'color: teal'));
  repo.write('docs/roadmap.md', '# Roadmap\n\n- Gift cards\n');
  repo.write('.env', 'API_KEY=demo\n');
}

function js(name, comment = name) {
  return `export function ${name}(input) {\n  // ${comment}\n  return input;\n}\n\n`;
}

function css(selector, declaration) {
  return `${selector} {\n  ${declaration};\n}\n`;
}
