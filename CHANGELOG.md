# localidraw

## 0.10.1

### Patch Changes

- [#72](https://github.com/edspencer/localidraw/pull/72) [`80ddbf3`](https://github.com/edspencer/localidraw/commit/80ddbf38d87eec10318d272030bb5ef8dd01aab5) Thanks [@dependabot](https://github.com/apps/dependabot)! - **The Docker image for this release is published.** 0.10.0 reached npm, but its image push to
  `ghcr.io/edspencer/localidraw` failed, so `:0.10.0` and `:latest` were never updated for it. This release publishes the
  image again. Nothing else changes for people using Localidraw: it also carries development-tooling updates
  (Playwright 1.66) and a fix for a flaky browser test.

## 0.10.0

### Minor Changes

- [#66](https://github.com/edspencer/localidraw/pull/66) [`bf7f3fe`](https://github.com/edspencer/localidraw/commit/bf7f3fe207774b80e39c7c7aa248a7c38a3497f3) Thanks [@edspencer](https://github.com/edspencer)! - **Stamp a copy with C.** Press <kbd>C</kbd> and another copy of the last thing you added to the canvas (drawn, typed,
  pasted or stamped: a shape with its label, a text, an arrow, a group) goes where the mouse is, the same size and
  style, selected, and undone in one step. What was in the file when it opened, or came from disk since, doesn't count.

## 0.9.0

### Minor Changes

- [#61](https://github.com/edspencer/localidraw/pull/61) [`c669ffd`](https://github.com/edspencer/localidraw/commit/c669ffdce1c0746a8ff42ec8c59692eb6434c6fa) Thanks [@edspencer](https://github.com/edspencer)! - **The page, serving the list of folders.** The Canvases sidebar is grouped by folder, Scratch first, with each
  folder's projects as smaller headers; a folder that isn't there is greyed out as missing, and a `config.json` that
  doesn't parse is reported at the top. A brand-new install opens on "Start drawing" (in Scratch), and with no folders
  added a dismissable card gives the command to add one (`localidraw add ~/path/to/project`) with a copy button; after
  that, a small "Add a folder" link. Serving the list, the Library is `~/.localidraw/library.excalidrawlib`, made on the
  first change from the browser's Library, unless the open canvas's folder has its own.

- [#59](https://github.com/edspencer/localidraw/pull/59) [`8f26a05`](https://github.com/edspencer/localidraw/commit/8f26a05d6a985e598a106e007c1454732f89f7e8) Thanks [@edspencer](https://github.com/edspencer)! - **One Localidraw for drawings all over your machine.** `localidraw` with no folder now serves Scratch
  (`~/.localidraw/drawings`, made with its first canvas) and the folders listed in `~/.localidraw/config.json`, and
  follows that file as it changes: no restart. `localidraw add <folder> [--name <n>]`, `localidraw remove <name|folder>`
  and `localidraw folders [--json]` edit the list. A folder that's gone stays listed as missing and comes back when it's
  there; a config that doesn't parse keeps the last good list. Canvas paths in the page and the API start with the
  folder's name (`notes/flow.excalidraw`); each folder keeps its own trash and watcher, and a move between folders is
  refused. `localidraw <folder>` serves that folder alone, as before. **Breaking:** `localidraw` with no folder no longer
  serves the current folder; run `localidraw .` for that.

- [#62](https://github.com/edspencer/localidraw/pull/62) [`d93f9d4`](https://github.com/edspencer/localidraw/commit/d93f9d47727a7d376bd75742e00eff82badb69aa) Thanks [@edspencer](https://github.com/edspencer)! - **The service serves Scratch and your folders.** `localidraw service install` takes no folder now: the service runs
  `serve` with none, so it serves Scratch and the list, and `localidraw add <folder>` is all a new folder takes, with no
  restart. A folder given to `install` is a usage error pointing at `localidraw add`. `service status` says how many
  folders are listed (`folders` and `scratch` in `--json`, in place of `folder`). A service installed by 0.8 names one
  folder: `status` warns, and `restart` (or `update`) writes it again without it; add that folder with `localidraw add`
  to keep it. **`--open` (`-o`)** on `serve`, `service install` and `service start` opens the page once it answers.
  `localidraw` with no folder, on a port a Localidraw serving the list holds already (the service, say), prints
  `Localidraw is already running: <url>`, opens it with `--open`, and exits 0 instead of 1. **`doctor`** checks that
  `~/.localidraw/config.json` parses and that every listed folder is there, and counts the file watches across Scratch
  and every listed folder; it no longer looks at the current folder.

## 0.8.1

### Patch Changes

- [#52](https://github.com/edspencer/localidraw/pull/52) [`9fcdb2f`](https://github.com/edspencer/localidraw/commit/9fcdb2f0a4d8337a668f613e94baa88006725c78) Thanks [@edspencer](https://github.com/edspencer)! - `localidraw service install` no longer prints a linger line when `loginctl` can't answer; it prints the `sudo loginctl enable-linger` line only when linger is off, as CLI contract 1.0 (§7) says. `doctor` still reports that check as skipped. The copies of the contract's reference code are re-synced to 1.0.

## 0.8.0

### Minor Changes

- [#50](https://github.com/edspencer/localidraw/pull/50) [`46fcbdd`](https://github.com/edspencer/localidraw/commit/46fcbdd68377b45d97d458f5ccd2fbaf9fcfb68f) Thanks [@edspencer](https://github.com/edspencer)! - **`--json` on `service install`, `uninstall`, `start`, `stop` and `restart`**, as on `service status`: one JSON document on stdout, whatever happened, and what's said for a person on stderr. The document is what `service status --json` reports, taken afterwards, plus `ok`, `action` and, when it failed, `error` (`"busy"` for exit 75, `"not installed"` for exit 4, or the reason), and the action's own fields: `wasRunning` (start, stop), `wasInstalled` (uninstall), `rewritten` (restart), `movedFrom` (install), and `dryRun` and `rendered` (install --dry-run, whose unit is in the document rather than on stdout). The exit codes don't change. `service logs --json` is still a usage error (exit 2).
  
  **`localidraw serve --quiet` (`-q`)** prints only the first line, `Localidraw <version>: <url>`. Hosted (a `--host` beyond loopback), the warning that Localidraw has no login still goes out, on stderr.

### Patch Changes

- [#48](https://github.com/edspencer/localidraw/pull/48) [`c566b22`](https://github.com/edspencer/localidraw/commit/c566b2236350f00e3c0afebee3479b0203f4f60e) Thanks [@edspencer](https://github.com/edspencer)! - The service's log, `~/.localidraw/logs/service.log`, no longer grows for good: Localidraw rotates it itself once it's past 8 MB, copying it to `service.log.1` and emptying it in place, and keeps three old ones (`.1` to `.3`). A `localidraw` run in a terminal has no such log, and does nothing.
  
  `service status` and `localidraw doctor` now warn when the service runs another install of Localidraw than the one you're asking (a second global install, or another Node's): `doctor`'s `unit` check is a warning (`!`, exit code unchanged) with the fix, `localidraw service install` from the install you mean it to run.
  
  A first `service install` that the service manager refuses still leaves no unit behind; that's now done by the contract's reference code rather than by Localidraw.

## 0.7.0

### Minor Changes

- [#46](https://github.com/edspencer/localidraw/pull/46) [`f40a2ed`](https://github.com/edspencer/localidraw/commit/f40a2ed878d92bccf71c1a7a7c99db94c170bd6a) Thanks [@edspencer](https://github.com/edspencer)! - `localidraw update`, `localidraw busy` and `localidraw doctor`, from the [CLI contract](https://github.com/edspencer/cli-contract) that Ed's local tools share.
  
  - **`localidraw update [--check] [--to <version|tag>] [--yes] [--force] [--json]`** updates a global npm, pnpm, bun or Volta install to the latest version. With the service installed, it stops it, installs the new version, starts it through the new version's `service install --refresh`, and waits for it to answer; if it doesn't, it puts the old version back and exits 6 (7 if that fails too). `--check` only looks, and `service status` (and its `--json`, as `update`) repeats what it found. Docker, npx, a checkout and a global folder you can't write to get the command to run instead, and exit 5. Without a terminal it needs `--yes` (exit 2). `upgrade` works too. Localidraw asks the npm registry only when you run `update` or `doctor`, never by itself.
  - **`localidraw busy [--json]`** exits 0, 75 while a canvas or the Library is being saved, or 3 when nothing is running. The server answers `GET /api/busy` with counts only (`{ busy, version, counts: { canvas, library } }`), through the same host checks as everything else. An open page isn't counted: it saves what's due once the server is back, which a new browser test proves by restarting the server mid-save.
  - **`service stop` and `service restart` can now exit 75**: they refuse, changing nothing, while a save is being written, unless `--force` (which says `Overriding: …` and goes ahead). A script that stops the service should retry on 75.
  - **`localidraw doctor [--json] [--offline]`** checks Node, how it was installed, the service, the version running, the port, linger, `~/.localidraw`, that the page is built, that the folder is readable, and on Linux the limit on file watches, with a fix for each failure. It exits 1 if a check failed.
  - **The image** sets `LOCALIDRAW_IN_DOCKER=1` and puts `localidraw` on `PATH`, so `docker exec <container> localidraw busy` works, and Watchtower can wait for a quiet moment with the pre-update hook `localidraw busy`. The self-hosting page's new "Upgrading" section has the details.
  - `update`, `busy` and `doctor` were reserved names that exited 2; they're commands now.

## 0.6.0

### Minor Changes

- [#44](https://github.com/edspencer/localidraw/pull/44) [`fdd2936`](https://github.com/edspencer/localidraw/commit/fdd29361190685fbd64aab755020fd73f7b92fd5) Thanks [@edspencer](https://github.com/edspencer)! - `localidraw service`: run Localidraw in the background on macOS (a launchd LaunchAgent) or Linux (a systemd user
  service), from login on, serving one folder. `service install <folder>` writes it, starts it and waits until it
  answers, with `--port`, `--host`, `--allowed-host` and `--poll` as for `serve` (a host beyond loopback still needs an
  allowed host), plus `--refresh` to re-write it from what it records and `--dry-run` to print it. Then `uninstall`,
  `start`, `stop` (which doesn't disable it: it's back at the next login), `restart`, `status [--json]` and
  `logs [-f] [-n <lines>]`. There's one service per machine; its log is `~/.localidraw/logs/service.log`, and your
  canvases stay in the folder it serves. See https://localidraw.edspencer.net/service/.
  
  New exit codes, for scripts: `service status` exits 0 when it's running and answering, 3 when it's installed but not
  running or not answering, and 4 when nothing is installed; `start`, `stop`, `restart` and `logs` exit 4 with nothing
  installed too. `service` was reserved (exit 2) in 0.5.0. On Windows, `service status` exits 4 and the other `service`
  commands exit 1: not supported yet.
  
  `serve` now writes `~/.localidraw/runtime.json` (readable only by you) once it's listening, saying where it is, and
  removes it when it stops.

## 0.5.0

### Minor Changes

- [#42](https://github.com/edspencer/localidraw/pull/42) [`9e68244`](https://github.com/edspencer/localidraw/commit/9e68244e37b5ba79bb17a497db03ea0b1be335c3) Thanks [@edspencer](https://github.com/edspencer)! - The command line follows the [CLI contract](https://github.com/edspencer/cli-contract) that Ed's local tools share.
  
  - **`localidraw serve [folder]`** runs it in the foreground. It's still the default, so `localidraw ~/notes` works as
    before.
  - **Command names win over folder names.** `service`, `update`, `busy` and `doctor` are reserved for commands still to
    come, and exit 2 for now. A folder with one of those names, or called `serve`, is given as `./service`.
  - **Ctrl-C and SIGTERM stop it cleanly.** It stops taking requests, lets any save under way finish writing (for up to
    five seconds), and exits 0. `docker stop` now exits 0 rather than 143. On Windows, Ctrl-Break does the same, and so
    does the IPC message `"stop"` from a Node parent.
  - **Exit codes changed, which scripts may see:** a port in use exits **1**, where it exited 2. A missing built page
    exits 1 too. Usage errors still exit 2, and now print the usage after the message instead of `(see --help)`.

## 0.4.1

### Patch Changes

- [#34](https://github.com/edspencer/localidraw/pull/34) [`8d187bb`](https://github.com/edspencer/localidraw/commit/8d187bb0d4f05c72415da75b97dd8a7112f3139e) Thanks [@edspencer](https://github.com/edspencer)! - The page bundles patched `lodash-es` (4.18) and `nanoid` (3.3.20), clearing 6 of the 11 `npm audit` findings in Excalidraw's dependencies. The rest are triaged in SECURITY.md.

- [#39](https://github.com/edspencer/localidraw/pull/39) [`6672a4e`](https://github.com/edspencer/localidraw/commit/6672a4eb73a7f31d81365f2b8674155dff904db2) Thanks [@edspencer](https://github.com/edspencer)! - The empty-folder screen opens the first canvas as soon as one is made on disk (by an agent, a `git pull`, or another page), instead of saying there are none until you reload.

- [#38](https://github.com/edspencer/localidraw/pull/38) [`7dc931c`](https://github.com/edspencer/localidraw/commit/7dc931c5fdc5d1f3ec32becbcad0ed3be6d01a6c) Thanks [@edspencer](https://github.com/edspencer)! - A canvas whose deletion on disk was heard before it turned up at its new path (a `git mv`), or back at its old one, no longer goes on saying "Not saved" when nothing was drawn meanwhile.

- [#32](https://github.com/edspencer/localidraw/pull/32) [`91b03c5`](https://github.com/edspencer/localidraw/commit/91b03c518dcacd8f52e47478cb8ebc59aa4b211c) Thanks [@edspencer](https://github.com/edspencer)! - On Linux, when the system's limit on file watches (`fs.inotify.max_user_watches`) is reached in a big folder, Localidraw now says so once, with what to do, instead of quietly missing changes in the folders past the limit.

- [#31](https://github.com/edspencer/localidraw/pull/31) [`ad6b86e`](https://github.com/edspencer/localidraw/commit/ad6b86e6a1f2e1bd86b7bef7037e8b6284bea91b) Thanks [@edspencer](https://github.com/edspencer)! - Windows: `--open` starts the default browser through `rundll32 url.dll,FileProtocolHandler` instead of `explorer`, and CI now tests Windows (Node 22 and 24) on every change, the packed package included.

## 0.4.0

### Minor Changes

- [#25](https://github.com/edspencer/localidraw/pull/25) [`ad04c8f`](https://github.com/edspencer/localidraw/commit/ad04c8faede9e6a8b00f6521914986c96e84e47d) Thanks [@edspencer](https://github.com/edspencer)! - Excalidraw's Library is kept now. By default it's in the browser, so it survives a reload. Put a `library.excalidrawlib` at the top of the folder (`touch` one, or copy in an export) and the Library is that file instead: shared by everyone using the folder, watched like a canvas, merged by item when it changed on both sides, and written only when the Library actually changes.

- [#26](https://github.com/edspencer/localidraw/pull/26) [`e30a484`](https://github.com/edspencer/localidraw/commit/e30a48411791be01fefdc570f7230ddec6d02c5f) Thanks [@edspencer](https://github.com/edspencer)! - When an edit of yours loses to a change on disk (the same element changed on both sides at once, and the file's version won), a quiet notice beside the save status says so, and **Show** selects those elements. Also fixed: after a save that met a change on disk, the status could stay at "Saving…" for good when the merge left nothing to save.

- [#27](https://github.com/edspencer/localidraw/pull/27) [`3396828`](https://github.com/edspencer/localidraw/commit/33968286831a61d27df8fa07546a033a4b3b8cf5) Thanks [@edspencer](https://github.com/edspencer)! - Rename, move and delete canvases from the sidebar: each canvas has a menu (its ⋯ button, or a right-click). Rename or move edits the canvas's path in place and never replaces another file; the open canvas is saved first and the page follows it. Delete asks first, and never deletes anything: the file moves into `.localidraw/trash/` in the folder, and **Undo** puts it back.

### Patch Changes

- [#29](https://github.com/edspencer/localidraw/pull/29) [`279c094`](https://github.com/edspencer/localidraw/commit/279c094af9a3a9fc3ce4b03b576e49fcb364e56d) Thanks [@edspencer](https://github.com/edspencer)! - Small fixes to the editor: text an agent sized too small is measured again when a canvas opens (or the agent's change arrives), so it's no longer clipped, and opening still writes nothing; the "isn't running" notice sits in the footer instead of over the toolbar; and in the dark theme the page no longer flashes white as it loads.

- [#23](https://github.com/edspencer/localidraw/pull/23) [`7454383`](https://github.com/edspencer/localidraw/commit/74543837927ec2d00a33dc433ecdfd770d1ec3dc) Thanks [@edspencer](https://github.com/edspencer)! - Switching canvases no longer flashes: the page keeps one Excalidraw and swaps the canvas in it, instead of mounting a new one each time. Each canvas keeps its own view and its own undo history, and a save that's still due or on its way when you switch lands in the canvas it came from (merged, if an agent changed that file meanwhile).

- [#30](https://github.com/edspencer/localidraw/pull/30) [`714fb31`](https://github.com/edspencer/localidraw/commit/714fb312b1a641a9e51698bc3afe6286ce0bf87d) Thanks [@edspencer](https://github.com/edspencer)! - When a save fails behind a reverse proxy while Localidraw is down, the status now says why ("Not saved: The server answered 502.") instead of ending at "Not saved:".

- [#28](https://github.com/edspencer/localidraw/pull/28) [`2adb997`](https://github.com/edspencer/localidraw/commit/2adb9976b33402b7e5b460c1d6ea7042aaadbd77) Thanks [@edspencer](https://github.com/edspencer)! - When the open canvas is moved on disk (a `git mv`, an agent's rename), the page now follows it to its new path instead of saving a copy back at the old one. When it's deleted on disk, the page says so and never writes it back by itself: **Save it again** does that, and if the file comes back (a checkout), it picks up where it was. Also, on Linux, a canvas that arrived along with a new folder (moved into one, or a checkout) wasn't announced until it next changed.

## 0.3.0

### Minor Changes

- [#21](https://github.com/edspencer/localidraw/pull/21) [`8237eb1`](https://github.com/edspencer/localidraw/commit/8237eb1cdab844731688240a179ac0c5ea848ec8) Thanks [@edspencer](https://github.com/edspencer)! - A Docker image, `ghcr.io/edspencer/localidraw`, for amd64 and arm64, with an SBOM and build provenance. It runs as
  the `node` user with the canvases at `/canvases` and a health check on `/api/health`, listens on `0.0.0.0` inside the
  container, and won't start without `LOCALIDRAW_ALLOWED_HOSTS`. The repository's `compose.yaml` publishes it on
  loopback, and has examples for a folder on a NAS and for a reverse proxy. The docs site's Self-hosting page covers
  Docker, Compose, reverse proxies (Caddy with forward auth, or basic auth) and the limits.

- [#19](https://github.com/edspencer/localidraw/pull/19) [`19b6f97`](https://github.com/edspencer/localidraw/commit/19b6f976ac40f8a2ea9d5a1d91766dccba7f01bb) Thanks [@edspencer](https://github.com/edspencer)! - Localidraw can be hosted, behind a reverse proxy that does the login. `--host <addr>` (or `LOCALIDRAW_HOST`) listens
  beyond 127.0.0.1, and `--allowed-host <name>` (repeatable, or `LOCALIDRAW_ALLOWED_HOSTS`, comma-separated) names the
  hosts it answers to; a `--host` that isn't loopback refuses to start without one. The `Host` must be loopback or an
  allowed host, and an `Origin` must be `http(s)://` and that same host. `--poll [ms]` (or `LOCALIDRAW_POLL`) finds
  changes by checking the files, for folders on NFS or SMB, where another machine's writes send no file events. At
  startup it prints what's in effect, and warns that Localidraw has no login of its own.
  
  Also: writes must be `application/json` (anything else is a 415); `/api/health` returns `{ ok, version }`; the page's
  script and stylesheet have a hash in their names, and every hashed file is cached for good while the page itself is
  revalidated; and responses are compressed with brotli or gzip when the browser accepts it.
  
  Fixed: behind a reverse proxy, a page stayed offline for good after the server restarted, because the proxy answered
  502 while it was down and the browser stopped reconnecting. It now keeps trying, and catches up when it's back.

## 0.2.1

### Patch Changes

- [#17](https://github.com/edspencer/localidraw/pull/17) [`d2804eb`](https://github.com/edspencer/localidraw/commit/d2804eb65e0a47beb08f938180d31cedf8271189) Thanks [@edspencer](https://github.com/edspencer)! - The package's homepage is now the docs site, https://localidraw.edspencer.net, with a guide to editing canvases from a coding agent.

- [#15](https://github.com/edspencer/localidraw/pull/15) [`a8765d3`](https://github.com/edspencer/localidraw/commit/a8765d39ef45a9ee77b3f185ad4ce8a7e7ff288f) Thanks [@edspencer](https://github.com/edspencer)! - A request for a path starting with `//` (such as `//?canvas=…`) no longer stops the server: it's a 404.

- [#13](https://github.com/edspencer/localidraw/pull/13) [`e4ece54`](https://github.com/edspencer/localidraw/commit/e4ece5463780abef3b50a9012f25bbe025161d98) Thanks [@edspencer](https://github.com/edspencer)! - A new icon: a folder with a diagram in it, on Excalidraw's violet, in place of the placeholder pencil.

## 0.2.0

### Minor Changes

- [#1](https://github.com/edspencer/localidraw/pull/1) [`c483f4a`](https://github.com/edspencer/localidraw/commit/c483f4a2fb01fda9efc1e2466b2fcc1a11c27067) Thanks [@edspencer](https://github.com/edspencer)! - The first release on npm, so `npx localidraw` now works. It's published from CI with npm provenance, so you can
  check which commit and workflow built it (`npm audit signatures`).

### Patch Changes

- [#10](https://github.com/edspencer/localidraw/pull/10) [`3997854`](https://github.com/edspencer/localidraw/commit/39978545ed7196aa0851bd4e7c57f1637a4cac5d) Thanks [@edspencer](https://github.com/edspencer)! - A canvas that won't open is no longer a dead end. A link to one that isn't there (a bookmark to a renamed file), or
  a file that isn't a scene, now shows why, with your canvases listed so you can open another or make one, in your
  theme. It opens by itself once the file is there and valid, so an agent can fix it while you watch. A `.excalidraw`
  file that's JSON but not a scene is no longer opened as a blank canvas that a drawing would save over, and an empty
  file (`touch plan.excalidraw`) opens as an empty canvas. The "Opening…" screen follows the dark theme too.

- [#11](https://github.com/edspencer/localidraw/pull/11) [`686a896`](https://github.com/edspencer/localidraw/commit/686a89606817c1c1649f6d8e8f84e8c037992e81) Thanks [@edspencer](https://github.com/edspencer)! - When Localidraw is started again after being stopped, an open page now catches up with what changed on disk while it
  was gone (a `git pull`, an agent's edit, a new canvas): the open canvas merges the changes in and the sidebar lists
  what's new. Before, it showed the old version until you drew something.

- [#12](https://github.com/edspencer/localidraw/pull/12) [`762df76`](https://github.com/edspencer/localidraw/commit/762df76238b60cb0f837d0337607a6de10427191) Thanks [@edspencer](https://github.com/edspencer)! - Putting an older version of an open canvas back on disk now sticks. A `git checkout`, `git stash` or branch switch
  writes elements with lower versions than the ones on screen, and the page used to keep its own copies and save them
  straight back over the file, undoing the checkout. Now an element you haven't changed since the last save takes the
  file's copy, whatever its version. One you have changed is a real conflict, and the higher version still wins.

- [#9](https://github.com/edspencer/localidraw/pull/9) [`88fff6a`](https://github.com/edspencer/localidraw/commit/88fff6acdaa6b313abe7bf5ca2c86a3ed6bdbe6f) Thanks [@edspencer](https://github.com/edspencer)! - The "No canvases yet" screen for an empty folder now follows the dark theme, like the rest of the page.

- [#7](https://github.com/edspencer/localidraw/pull/7) [`9b6ebfe`](https://github.com/edspencer/localidraw/commit/9b6ebfeb58edacf476a819513bad4fee367a2cdc) Thanks [@edspencer](https://github.com/edspencer)! - On Linux, changes made on disk to a canvas now keep showing up after you've saved it. Node's recursive file watch
  there stopped hearing a file once a new one was renamed over it, which is how Localidraw (and many editors and
  agents) save, so after your first save an agent's edits to that canvas no longer appeared until you reopened it.
  Localidraw now watches each folder instead, and skips dot-folders and `node_modules` rather than walking them.

## 0.1.0

The first version: a local Excalidraw for the `.excalidraw` files in a folder.

- Projects (folders) and canvases (files) in a Canvases tab in Excalidraw's own sidebar, with a filter and New canvas.
- Saves to the file as you draw; opening or moving around a canvas never writes it.
- Changes made on disk (a coding agent, a `git pull`) appear at once, merged per element with what you've drawn.
- Localhost only, port 3729 by default ("DRAW" on a phone keypad).
