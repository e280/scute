
# `@e280/scute` changelog
- 🟥 breaking change
- 🔶 deprecation or possible breaking change
- 🍏 harmless addition, fix, or enhancement



<br/><br/>

## v0.6

### v0.6.0
- 🟥 completely rework orb and pathing.
  - introduce the new callable `Path` class for composable filesystem navigation and relative urls.
  - replace `orb.root`, `orb.mod`, and `orb.dest` strings with `orb.root`, `orb.module`, and `orb.output` Path instances.
  - eliminate the magic path prefixes (`/`, `$/`, `@/`) and `orb.path`.
  - `orb.url` and `orb.hashUrl` accept a module-relative string or a Path instance.
  - replace the positional `rooted` boolean with a `{rooted: true}` option.
  - rename `orb.hashurl` to `orb.hashUrl`.
  - rename `orb.place` to `orb.include`.
  - rename `orb.inject` to `orb.raw`.
  - urls are now percent-encoded, and trailing `index.html` is omitted.
  - query params and fragments should now be appended to the resulting url, rather than included in the input path.
  - remove the `Resolver` class.
- 🟥 replace `orb.io` and the `Io` class with standalone file functions.
  - `read`, `write`, `readJson`, `writeJson`, `list`, and `packageVersion`.
  - these accept filesystem path strings or Path instances.
  - `write` now supports async Html rendering and binary data.
  - use native node directory creation instead of shelling out to `mkdir`.
- 🟥 change default cli directories from `s/` and `x/` to `src/` and `dist/`.
  - add `--e280` (`-e`) to restore our beloved e280 defaults.
- 🟥 rename bundle outputs from `.bundle.min.js` to `.bundled.js`.
- 🟥 rename `Pathing.dest` to `Pathing.output`, and `ExeDefaultFn` to `ExeReadyFn`.
- 🟥 remove the `FilePath` type from public exports.
- 🟥 remove `untab` tool in favor of `untab` from stz.
- 🍏 introduce browser-specific entrypoint, `@e280/scute/browser`, with `BlogAnalysis` class.
- 🍏 introduce blog utilities.
  - `writeBlog` writes a whole dang blog.
  - `BlogAnalysis` class accepts a catalog json object.
  - `loadPosts` loads markdown posts with toml frontmatter.
  - supports drafts, tags, automatic banner and social image discovery, and duplicate slug detection.
  - posts are returned newest first, with rendered html content.
- 🍏 add `websiteCard` and `articleCard` helpers for open graph metadata, including article publication times, sections, and tags.
- 🍏 hash urls now hash actual file bytes, supporting binary assets correctly.
- 🍏 watch mode now performs an initial build.
- 🍏 improve watcher error reporting.
- 🍏 forward stdout and stderr from templates and exe scripts to the terminal.
- 🍏 automatically create parent directories when emitting html pages.
- 🍏 improve cross-platform filesystem path handling.
- 🍏 add Path and Orb test suites.
- 🍏 overhaul readme.
- 🍏 update deps.



<br/><br/>

## v0.5

### v0.5.8
- 🍏 update deps.

### v0.5.7
- 🔶 rework esbuild bundling.
  - all bundles are now generated in a single esbuild shot.
  - this allows multiple bundles to share chunks when code splitting is enabled (on by default).
  - i don't think it's a breaking change, but, it should optimize the chunking.

### v0.5.6
- 🍏 add cli options `--sourcemap` and `--minify`.
- 🍏 update deps.

### v0.5.5
- 🍏 update deps.

### v0.5.4
- 🍏 update deps.

### v0.5.3
- 🍏 update deps.

### v0.5.2
- 🍏 fix html escaping logic in npm link scenarios, by using a `Symbol.for` to identify Html instances (instead of `instanceof`)
- 🍏 update deps

### v0.5.1
- 🍏 update deps

### v0.5.0
- 🟥 make `--also-watch` comma-separated to match --in (previously it was semicolon separated)
- 🍏 update deps



<br/><br/>

## v0.4

### v0.4.1
- 🍏 add `--also-watch` option, defaults to `"node_modules"`
  - this means, scute is now watching and rebuilding when it sees any changes under node_modules
  - this is really nice for workflows where you're leveraging `npm link` a lot to work locally on inter-related packages
  - yet to be seen if this could be a performance issue

### v0.4.0
- 🟥 delete all previously deprecated stuff
- 🟥 swap order, so that `exe` scripts happen *before* `.html.ts` are generated
- 🍏 esbuild configured to load `.css` as text
- 🍏 esbuild legalComments set to `linked`, should emit legal comments txt with each bundle
- 🟥 reworked orb/resolver pathing
  - 🟥 orb/resolver now has `root`, `dest`, and `mod` paths
  - 🟥 orb/resolver `url` and `hashurl` methods now accept optional `rooted` boolean
  - 🍏 added "@/path/from/dest" pathy form



<br/><br/>

## v0.3

### v0.3.2
- 🍏 add --splitting option to scute cli, for esbuild

### v0.3.1
- 🍏 improve socialcard optionals

### v0.3.0
- 🟥 moved octo to its own package! see https://github.com/e280/octo



<br/><br/>

## v0.2

### v0.2.2
- 🍏 fix readme on templating

### v0.2.1
- 🔶 deprecate `emojiSvg` in favor of `dataSvgEmoji` or `svgEmoji`
    ```ts
    // old bad
    html`<link rel="icon" href="${emojiSvg("🗿")}"/>`

    // new good
    html`<link rel="icon" href="${dataSvgEmoji("🗿")}"/>`

    // new good
    html`<link rel="icon" href="data:image/svg+xml,${svgEmoji("🗿")}"/>`
    ```

### v0.2.0
- 🟥 glob cli flags are now semicolon delimited.
  - `--copy="**/*.css;**/*.json"`
  - `--exclude="**/*.css;**/*.json"`
- 🍏 more extensive default --copy files



<br/><br/>

## v0.1

### v0.1.5
- 🍏 scute now avoids unnecessary writes whenever possible (checking file hashes)
- 🍏 update dependencies

### v0.1.4
- 🍏 update dependencies

### v0.1.3
- 🔶 deprecated 'ssg', and uprooted all its exports, eg,
  - `ssg.template` is now also exported as just `template`, same with `page`, `exe`, etc
  - same with all metas like `ssg.meta.viewport` is now available as `viewport`, etc
- 🔶 deprecated `page` helper, prefer to just let people write their own html doc
- 🍏 added new `emojiSvg` snippet which produces a data svg out of the provided emoji -- great for insta-favicons!
- 🍏 only write out templating results when genuine changes are detected (cuts down on mtime noise)
- 🍏 rework readme
- 🍏 updated dependencies

### v0.1.2
- 🍏 add `--debounce` param to watch routine
- 🍏 updated dependencies

### v0.1.1
- 🍏 updated dependencies

### v0.1.0
- 🍏 improve readme
- 🍏 updated dependencies



<br/><br/>

## v0.0

### v0.0.0
- 🍏 updated dependencies

### v0.0.0-8
- 🍏 enable esbuild code splitting for dynamic imports

### v0.0.0-7
- 🍏 update dependencies
- 🍏 formalize package exports

### v0.0.0-6
- 🍏 add these options to the esbuild bundles
  ```json
	format: "esm",
	target: "es2023",
	platform: "browser",
	```

### v0.0.0-5
- 🍏 update dependencies

### v0.0.0-4
- 🍏 fix `orb.packageJson` and io `readJson` and `writeJson` pathing issue

### v0.0.0-3
- 🟥 rename `temple` to `ssg`
- 🟥 move `exe` to `ssg.exe`
- 🟥 move `html.template` to `ssg.template`
- 🍏 add `js` option to `ssg.page`

### v0.0.0-2
- 🍏 add `.exe.js` script execution and `exe` exported fn
- 🍏 reworked watch routine, now has deterministic order

### v0.0.0-1
- 🍏 first release

