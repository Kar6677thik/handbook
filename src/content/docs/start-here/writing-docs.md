---
title: Writing & maintaining these docs
description: How to add, edit, and verify pages, and the rules that keep the docs useful.
sidebar:
  order: 4
---

These docs only help if they are true.

## Where the docs live

Each page is a Markdown file in `src/content/docs/`. You don't need the website to read them: a text editor or the code host's web view works too. The website adds search and navigation on top.

## Run the site locally

```sh
npm install        # once
npm run dev        # live preview at http://localhost:4321
npm run build      # build the static site into dist/ (also checks every internal link)
npm run preview    # serve the built site
npm run audit      # list stale pages, unverified pages, and open TODOs
npm run audit -- --repos   # also: which projects changed since their page was written
```

To build, you need Node.js 22 or newer. The built site in `dist/` is plain HTML. Any web server can host it: nginx, S3, GitHub Pages, or a USB stick with `npx serve dist`.

## Add a page

1. Copy a template from `templates/` in the repository root. See [Templates](/reference/templates/).
2. Save it in the right folder under `src/content/docs/`. The folder decides which sidebar section it appears in.
3. Fill in the frontmatter (below), write the page, and remove the `TODO:` markers as you go.
4. Run `npm run build` to catch broken links.

## Frontmatter

```yaml
---
title: Trigrep                   # required
description: One-line summary.   # shows in search results
owner: Kar6677thik               # who keeps this page true
lastVerified: 2026-11-06         # when a PERSON last checked it against reality
commandsRun: 2026-12-22          # when a script or an agent last ran its commands
repo: Kar6677thik/trigrep        # project pages: the public repo…
repoCommit: cd8d2c4              # …and the commit the page was written against
reviewEvery: 90                  # days before it is flagged stale (default 90)
sidebar:
  order: 2                       # optional: position within its section
---
```

## Rules

- **Write commands people can copy and paste.** Use exact commands, not "restart the service".
- **Never put anything that would help someone attack the home server.** This site and its repository are public. No IP addresses, tailnet names, SSH usernames, ports, credential or backup file paths, firewall or exposure details, exact software versions, or known security gaps. Use placeholders and keep the real values in the owner's private notes. See [Private details](/start-here/private-details/). The build fails if `npm run check:confidential` finds one.
- **Never put secrets here.** Say *where* a secret is kept (e.g. "vault path `prod/db/admin`"), never the value itself.
- **Explain why, not just what.** The reasons behind a design are the first thing people forget. Record big ones as [decisions](/architecture/decisions/).
- **Verify, then date it.** Only change `lastVerified` after you've checked the page yourself against the real system. If an AI or a script ran the commands, set `commandsRun` instead, and say on the page what was run and what wasn't.
- **A project page answers five questions:** what is it, where did I stop, how do I run it, how do I test it, which file do I open first. Link to the README for the rest; copies go stale.
- **Mark gaps with `TODO:`** instead of guessing. `npm run audit` lists every one.
- **Update the docs in the same change as the system.** A pull request that changes infrastructure without updating its page isn't finished.
