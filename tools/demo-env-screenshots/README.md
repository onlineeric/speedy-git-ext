# Demo environment and screenshots

Everything needed to write the Speedy Git user manual with real screenshots: a demo
environment in Docker, and scripts that click through the extension and photograph it.
The text and pictures it produces live in `website/`, so any person or agent can stop and resume from the repository.

Nothing here ships with the extension (`tools/**` is in `.vscodeignore`).

## Quick start

Needs Docker and Bash (Linux, macOS, WSL2 or Git Bash). Run from the repository root:

```bash
./tools/demo-env-screenshots/start.sh          # build the current source and start the demo
./tools/demo-env-screenshots/shoot.sh smoke    # check that everything works
./tools/demo-env-screenshots/shoot.sh          # retake every chapter's screenshots
./tools/demo-env-screenshots/stop.sh           # remove the demo
```

`start.sh` prints a local address, so you can also use the demo in your own browser.
After changing the extension's source, run `start.sh` again.

## How it works

| Part | Contents | Changes when |
| --- | --- | --- |
| Docker image | code-server (VS Code in a browser), Chrome, Playwright, Node.js, pnpm | A tool is upgraded |
| Container start | The extension, built from the repository's current source | Every `start.sh` |
| History | `test-repo` with 1,200 commits and two submodules, from the generators in `scripts/` | Every `start.sh` |
| Demo reset | New copies of the demo repositories and fresh editor settings | Before every chapter |

The repository is mounted read-only and built from a copy, so your `node_modules` and
`dist` are never touched. The image tag is a hash of its build files: changing the
Dockerfile always leads to a new image.

```text
tools/demo-env-screenshots/
├── start.sh, shoot.sh, stop.sh   # What you run
├── image.sh                      # Prepare or publish the tools image
├── common.sh                     # Shared by the scripts above
├── Dockerfile                    # Tools only, never the extension
├── container/                    # Scripts and settings used inside the container
├── demo/                         # Creates the demo repositories
└── shots/
    ├── run.mjs                   # Runs the chapters
    ├── lib/                      # Open the editor, act in the graph, take pictures
    └── chapters/                 # One script per manual chapter
```

Screenshots go to `website/src/assets/manual/<chapter>/` and are committed, except `smoke/` and
`readme*/` (for the repository's README, see `tools/readme-images/README.md`). The chapter text is in `website/src/content/docs/manual/`.

## Write a chapter's screenshots

Add `shots/chapters/<chapter>.mjs`. Start from `smoke.mjs`, which uses every helper. A chapter that needs
more than the demo has exports `prepare(repo)`, which changes `test-repo` before the editor opens, for that chapter only.

```js
import { commit, openMenu } from '../lib/actions.mjs';

// Optional: another window size.
export const editor = { width: 1180, height: 700 };

export default async function chapter({ page, graph, camera }) {
  await openMenu(graph, commit(graph, 'Add checkout address form'));
  await camera.menu('commit-menu'); // website/src/assets/manual/<chapter>/commit-menu.png
}
```

- `page` is the VS Code window. `graph` is the Speedy Git frame inside it.
- Scripts are read from the repository, so edits work without restarting.
- A chapter may change the demo repository: the next one gets a new copy.
- Commit hashes differ on every run, because commit times are relative to now. Find
  commits by their subject.

## Demo data

The editor opens the folder `projects`, which holds two repositories:

- `test-repo`: the generated history and its submodules, with recent work added on top: merges, tags, a stash, a linked
  worktree, unpushed commits, signed commits, and staged, changed and untracked files. `feature/wishlist` exists only on
  the remote. Combining `feature/checkout-flow` with `main` causes a conflict.
- `user-docs`: a small second repository.

All names and addresses are made up.

## Several agents at once

Give each agent its own named environment and its own chapters:

```bash
./tools/demo-env-screenshots/start.sh agent-1
./tools/demo-env-screenshots/shoot.sh --name agent-1 branches
./tools/demo-env-screenshots/stop.sh agent-1       # or: stop.sh --all
```

Never share one environment: a rebase in one agent's demo would appear in the other's screenshots.

## Reuse the environment in new Claude sessions

Do this once:

1. Publish the image, so that sessions download it instead of building it:

   ```bash
   docker login ghcr.io -u onlineeric    # token with the write:packages scope
   ./tools/demo-env-screenshots/image.sh publish
   ```

   Then make the `speedy-git-manual` package public in its GitHub settings.
2. Create a cloud environment at [claude.ai/code](https://claude.ai/code) with this setup script.
   Until this folder is merged, add `--branch feature/user-manual-env` to `git clone`.

   ```bash
   #!/bin/bash
   export CLAUDE_CODE_REMOTE=true
   git clone --depth 1 https://github.com/onlineeric/speedy-git-ext /tmp/manual-setup \
     && /tmp/manual-setup/tools/demo-env-screenshots/image.sh prepare || true
   ```

New sessions then start with the image on disk. Publish again after changing the Dockerfile.

## Known limits

- The editor is code-server on Linux, so the window frame and fonts differ slightly from
  desktop VS Code on Windows or macOS.
- The demo has no GitHub remote and no signed-in account. Avatars show initials, and screens
  that need GitHub sign-in must be captured by hand.
- The image is for x86-64. Apple silicon runs it through emulation, which is slower.

## Plan and progress

See [`specs/create-user-menu.md`](../../specs/create-user-menu.md): what to write, how to write a chapter,
and where to resume. The website has its own plan: [`specs/create-website.md`](../../specs/create-website.md).
