import { mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const SETTLE_MS = 350;
const DEFAULT_PADDING = 16;

/** Saves the pictures of one chapter to `website/src/assets/manual/<chapter>/<name>.png`. */
export class Camera {
  #page;
  #graph;
  #directory;

  constructor({ page, graph, directory }) {
    this.#page = page;
    this.#graph = graph;
    this.#directory = directory;
    rmSync(directory, { recursive: true, force: true });
    mkdirSync(directory, { recursive: true });
  }

  /** The whole editor window. */
  async window(name) {
    await this.#save(name);
  }

  /** Only the graph, optionally just its top `height` pixels. */
  async graph(name, { height = Infinity } = {}) {
    const box = await this.#graphBox();
    await this.#save(name, { ...box, height: Math.min(height, box.height) });
  }

  /** The area around one or more elements. */
  async around(name, locators, { padding = DEFAULT_PADDING } = {}) {
    const boxes = await Promise.all([locators].flat().map((locator) => locator.boundingBox()));
    await this.#save(name, intersect(pad(union(boxes), padding), await this.#graphBox()));
  }

  /** An open menu with the rows beside it, from the graph's left edge. */
  async menu(name) {
    const menus = await this.#graph.getByRole('menu').all();
    const boxes = await Promise.all(menus.map((menu) => menu.boundingBox()));
    const graphBox = await this.#graphBox();
    const area = pad(union(boxes), DEFAULT_PADDING);
    const top = area.y - 28;
    await this.#save(name, intersect({
      x: graphBox.x,
      y: top,
      width: area.x + area.width - graphBox.x,
      height: area.y + area.height - top,
    }, graphBox));
  }

  async #graphBox() {
    const frame = await this.#graph.parentFrame().frameElement();
    return frame.boundingBox();
  }

  async #save(name, clip) {
    await this.#page.waitForTimeout(SETTLE_MS);
    await this.#page.screenshot({ path: join(this.#directory, `${name}.png`), clip });
    console.log(`  ${name}.png`);
  }
}

function union(boxes) {
  const visible = boxes.filter(Boolean);
  if (visible.length === 0) throw new Error('Nothing to photograph: no element is visible.');
  const x = Math.min(...visible.map((b) => b.x));
  const y = Math.min(...visible.map((b) => b.y));
  const right = Math.max(...visible.map((b) => b.x + b.width));
  const bottom = Math.max(...visible.map((b) => b.y + b.height));
  return { x, y, width: right - x, height: bottom - y };
}

function pad(box, padding) {
  return { x: box.x - padding, y: box.y - padding, width: box.width + 2 * padding, height: box.height + 2 * padding };
}

function intersect(a, b) {
  const x = Math.max(a.x, b.x);
  const y = Math.max(a.y, b.y);
  return {
    x,
    y,
    width: Math.min(a.x + a.width, b.x + b.width) - x,
    height: Math.min(a.y + a.height, b.y + b.height) - y,
  };
}
