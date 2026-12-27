import type { Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const MAJOR_VERSION = '5';
/** Thanks to named people, and changes that users never notice. Both stay in the repository's file. */
const HIDDEN_SECTIONS = /^### (Credits|Internal)\b/;

/** Reads the releases of one major version from CHANGELOG.md, newest first. */
export function releasesLoader(): Loader {
  return {
    name: 'releases',
    schema: z.object({ version: z.string(), date: z.string() }),
    async load({ config, store, renderMarkdown }) {
      const changelog = await readFile(fileURLToPath(new URL('../CHANGELOG.md', config.root)), 'utf8');
      store.clear();
      for (const release of changelog.split(/^(?=## \[)/m)) {
        const [, version, date] = /^## \[([\d.]+)\] - (?:pre-release - )?(\S+)/.exec(release) ?? [];
        if (!version?.startsWith(`${MAJOR_VERSION}.`)) continue;
        const sections = release.split(/^(?=### )/m).slice(1).filter((section) => !HIDDEN_SECTIONS.test(section));
        if (sections.length === 0) continue;
        const rendered = await renderMarkdown(sections.join(''));
        // Every release has the same headings, so their ids would repeat on the page.
        rendered.html = rendered.html.replace(/(<h3) id="[^"]*"/g, '$1');
        store.set({ id: version, data: { version, date }, rendered });
      }
    },
  };
}
