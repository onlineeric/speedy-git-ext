import { alice, maya } from './people.mjs';
import { DemoRepo } from './repo.mjs';

/** A second repository, holding a submodule: feeds the repository and submodule selectors. */
export function createAcmeDocs({ path, submodulePath, signing }) {
  const sharedUi = DemoRepo.create(submodulePath, alice);
  sharedUi.commit({ by: maya, hoursAgo: 90, message: 'Add button component', files: { 'button.js': '// Button\n' } });
  sharedUi.commit({ by: maya, hoursAgo: 80, message: 'Add dialog component', files: { 'dialog.js': '// Dialog\n' } });

  const docs = DemoRepo.create(path, alice);
  docs.useSshSigning(signing);
  docs.commit({ by: alice, hoursAgo: 72, message: 'Start documentation site', files: { 'index.md': '# Acme docs\n' } });
  docs.commit({ by: maya, hoursAgo: 50, message: 'Add getting started page', files: { 'start.md': '# Start here\n' } });
  docs.commit({ by: maya, hoursAgo: 30, message: 'Add contact page', files: { 'contact.md': '# Contact\n' } });
  docs.git('-c', 'protocol.file.allow=always', 'submodule', 'add', '--quiet', submodulePath, 'shared-ui');
  docs.commit({ by: alice, hoursAgo: 6, message: 'Add shared-ui as a submodule', files: {} });
}
