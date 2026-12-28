/**
 * Runs chapter scripts: every file in `chapters/`, or only the ones named.
 *
 * A chapter exports a default async function receiving `{ page, graph, camera }`,
 * and may export `editor` to choose the window size (see `openGraph`) and `prepare`,
 * which receives the demo's `test-repo` as a `DemoRepo` before the editor opens.
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { alice } from '../demo/people.mjs';
import { DemoRepo } from '../demo/repo.mjs';
import { Camera } from './lib/camera.mjs';
import { openGraph } from './lib/editor.mjs';

const IMAGES_DIR = '/images';
const TEST_REPO = '/home/demo/projects/test-repo';
const SMOKE_TEST = 'smoke';
const shotsDir = dirname(fileURLToPath(import.meta.url));
const chaptersDir = join(shotsDir, 'chapters');

const available = readdirSync(chaptersDir)
  .filter((file) => file.endsWith('.mjs'))
  .map((file) => file.slice(0, -'.mjs'.length))
  .sort();
const requested = process.argv.slice(2);
const unknown = requested.filter((chapter) => !available.includes(chapter));
if (unknown.length > 0) {
  console.error(`Unknown chapter: ${unknown.join(', ')}. Available: ${available.join(', ')}`);
  process.exit(1);
}
const chapters = requested.length > 0 ? requested : available.filter((chapter) => chapter !== SMOKE_TEST);
if (chapters.length === 0) console.log(`No chapters yet. Try: shoot.sh ${SMOKE_TEST}`);

const failed = [];
for (const chapter of chapters) {
  console.log(chapter);
  try {
    await shoot(chapter);
  } catch (error) {
    failed.push(chapter);
    console.error(`  Failed: ${error.message}`);
  }
}
giveImagesToHostUser();
if (failed.length > 0) {
  console.error(`Failed chapters: ${failed.join(', ')}`);
  process.exit(1);
}

async function shoot(chapter) {
  execFileSync('bash', [join(shotsDir, '../container/reset-demo.sh')], { stdio: ['ignore', 'ignore', 'inherit'] });
  const { default: run, editor, prepare } = await import(join(chaptersDir, `${chapter}.mjs`));
  prepare?.(DemoRepo.open(TEST_REPO, alice));
  const { page, graph, close } = await openGraph(editor);
  try {
    const camera = new Camera({ page, graph, directory: join(IMAGES_DIR, chapter) });
    await run({ page, graph, camera });
  } finally {
    await close();
  }
}

/** The container runs as root; without this, a Linux host could not edit the images. */
function giveImagesToHostUser() {
  const { uid, gid } = statSync(IMAGES_DIR);
  execFileSync('chown', ['--recursive', `${uid}:${gid}`, IMAGES_DIR]);
}
