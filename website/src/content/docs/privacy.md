---
title: Privacy
description: What the Speedy Git extension and this website collect, and how to turn it off.
---

## The extension

### Usage statistics

Speedy Git collects anonymous usage statistics to find errors and to decide what to improve. They contain:

- which features are used, whether they succeeded, and standard error codes
- how long operations take, with commit counts only as rough ranges
- the versions of the editor, the operating system and Speedy Git
- your choices for some Speedy Git settings
- the anonymous machine and session identifiers that VS Code provides

They never contain:

- repository or workspace names and paths, or remote addresses
- the names of branches, tags, stashes and worktrees
- commit hashes, messages or changes
- the names, email addresses or pictures of authors
- file names, Git settings or Git output
- anything you type, such as search text

**To turn them off,** set `speedyGit.telemetry.enabled` to off in the settings, or turn off telemetry for the whole
editor. Either one stops all collection at once.

**To check what is sent,** open the **Speedy Git Telemetry** output channel, which records every event.
[telemetry.json](https://github.com/onlineeric/speedy-git-ext/blob/main/telemetry.json) lists all possible events.

### Connections to other services

| Service | When | What is sent |
| --- | --- | --- |
| Your Git remotes | When you fetch, pull or push, and in the background when you open or return to a graph | What Git itself sends |
| GitHub | To find author pictures, if `origin` is on github.com | The repository's name and the hash of a commit by that author |
| Gravatar | To find author pictures that GitHub does not provide | An MD5 hash of the author's email address |

Set `speedyGit.avatars.enabled` to off to show no pictures in the graph. The commit details panel and the author
filter can still ask Gravatar for a picture.

Signing in to GitHub is optional. Speedy Git uses it only to find author pictures.

## This website

This website has no analytics code, no advertising and no forms. Your choice of theme is saved in your own browser.

The site is hosted by Cloudflare. To deliver a page, Cloudflare processes technical data such as your IP address.
It gives us visitor statistics as totals, not about single people. See
[Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).

## Questions

Ask in [GitHub Issues](https://github.com/onlineeric/speedy-git-ext/issues). Issues are public, so leave out
personal details.
