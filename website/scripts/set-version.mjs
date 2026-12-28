// Gives the website the version that belongs to the extension's: same minor and patch, own major.
// The deployment runs this before the build. The result is not committed.
import { readFile, writeFile } from 'node:fs/promises';

/** Speedy Git 6.x is website 1.x. Lower this by one to raise only the website's major version. */
const MAJOR_OFFSET = 5;

const extensionFile = new URL('../../package.json', import.meta.url);
const websiteFile = new URL('../package.json', import.meta.url);

const { version } = JSON.parse(await readFile(extensionFile, 'utf8'));
const [, major, minorAndPatch] = /^(\d+)(\.\d+\.\d+)$/.exec(version) ?? [];
if (!major || Number(major) < MAJOR_OFFSET) throw new Error(`Unexpected extension version: ${version}`);

const website = JSON.parse(await readFile(websiteFile, 'utf8'));
website.version = `${Number(major) - MAJOR_OFFSET}${minorAndPatch}`;
await writeFile(websiteFile, `${JSON.stringify(website, null, 2)}\n`);
console.log(website.version);
