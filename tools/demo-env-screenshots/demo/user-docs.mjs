import { alice, carol } from './people.mjs';
import { DemoRepo } from './repo.mjs';

/** A small second repository, so that the repository dropdown appears. */
export function createUserDocs({ path }) {
  const docs = DemoRepo.create(path, alice);
  docs.commit({ by: carol, hoursAgo: 72, message: 'Start documentation site', files: { 'index.md': '# User docs\n' } });
  docs.commit({ by: carol, hoursAgo: 50, message: 'Add getting started page', files: { 'start.md': '# Start here\n' } });
  docs.commit({ by: carol, hoursAgo: 30, message: 'Add contact page', files: { 'contact.md': '# Contact\n' } });
}
