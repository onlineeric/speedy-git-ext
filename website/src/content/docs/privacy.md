---
title: Privacy
description: What the Speedy Git extension and this website collect, and how to turn it off.
---

## The extension

### Usage statistics

Speedy Git collects anonymous usage statistics to find errors and to decide what to improve. They go to Microsoft's
Azure Application Insights service, and contain:

- which features are used, whether they succeeded or were canceled, and standard error codes
- how long operations and starting up take, with commit counts only as rough ranges
- how many repositories and folders are open, and roughly how many graphs
- the editor, the operating system and Speedy Git, with their versions, and whether the editor runs on your computer, on the web or remotely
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
The editor, version and identifier values are added to each event when it is sent.
[telemetry.json](https://github.com/onlineeric/speedy-git-ext/blob/main/telemetry.json) lists all possible events.

### Connections to other services

| Service | When | What is sent |
| --- | --- | --- |
| Your Git remotes | When you fetch, pull or push, and in the background when you open or return to a graph | What Git itself sends |
| GitHub | To find author pictures, if `origin` is on github.com | The repository's name and the hash of a commit by that author |
| Gravatar | To find author pictures that GitHub has not provided | An MD5 hash of the author's email address |

Set `speedyGit.avatars.enabled` to off to show no pictures. Speedy Git then starts no new requests for them.

The release notes under **News** can show the GitHub pictures of people who contributed. They are loaded from GitHub when you open the notes.

Signing in to GitHub is optional. GitHub asks you to give access to your repositories, private ones included, because it
offers no smaller permission that works for them. Speedy Git sends the sign-in to GitHub with each picture request, and uses it for nothing else.

## This website

This website has no analytics code, no advertising and no forms. Your choice of theme is saved in your own browser.

The site is hosted by Cloudflare. To deliver a page, Cloudflare processes technical data such as your IP address.
It gives us visitor statistics as totals, not about single people. See
[Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).

## Questions

Ask in [GitHub Issues](https://github.com/onlineeric/speedy-git-ext/issues). Issues are public, so leave out
personal details.
