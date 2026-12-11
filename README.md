
<div align="center"><img alt="" width="256" src="https://i.imgur.com/Gm7Bj6q.png"/></div>

# 🐢 scute
> *cute lil buildy bundly buddy*

```sh
npm install --save-dev @e280/scute
```

**scute*** is the cute way to make websites in typescript. just look at that little turtle, *awww.*

- 🪄 [**#html,**](#html) templating.
- 🔮 [**#orb,**](#orb) paths, urls.
- 🪶 [**#blog,**](#blog) exe, markdown posts.
- 🐢 [**#scute,**](#scute) static site generator cli.
- 🐙 [**@e280/octo,**](https://github.com/e280/octo) terminal multiplexer.



<br/><br/>
<a id="html"></a>

## 🪄 html, templating.

### 🪄 example homepage.
- **`src/index.html.ts`**  
    scute cli will auto-build modules with a `.html.js` extension, expecting a `template` default export.
    ```ts
    import {template, html, dataSvgEmoji, websiteCard, packageVersion} from "@e280/scute"

    export default template(import.meta.url, async orb => html`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8"/>
          <meta name="viewport" content="width=device-width,initial-scale=1"/>
          <meta name="darkreader-lock"/>
          <style>@layer base{html{background:#000}}</style>

          <title>scute</title>
          <link rel="icon" href="${dataSvgEmoji("🐢")}"/>
          <style>${orb.raw("main.css")}</style>
          <script type="module" src="${orb.hashUrl("main.bundled.js")}"></script>

          ${websiteCard({
            themeColor: "#8FCC8F",
            title: "scute",
            description: "buildy bundly buddy",
            siteName: "e280",
            image: "https://e280.org/assets/e.png",
          })}
        </head>
        <body>
          <h1>🐢 scute</h1>
          <p>version ${packageVersion()}</p>
        </body>
      </html>
    `)
    ```

### 🪄 html tagged template literals.
- **say hello.**
  ```ts
  html`<div>hello</div>`
  ```
- **`html` returns an `Html` instance.**
  ```ts
  html`<div>hello</div>`.toString()
    // "<div>hello</div>"
  ```
- **strings are safely sanitized (html-escaped).**
  ```ts
  html`<div>${"<evil/>"}</div>`.toString()
    // "<div>&lt;evil/&gt;</div>"
  ```
- **nesting html.**
  ```ts
  html`<header>${html`<div>hello</div>`}</header>`
  ```
- **`html.raw` circumvents sanitization (does not escape html).**  
  > 🚨 *this allows injection attacks, trusted content only!*
  ```ts
  html`<div>${html.raw("<evil/>")}</div>`.toString()
    // "<div><evil/></div>"
  ```
- **`render` method is async and resolves promises!**
  ```ts
  await html`<div>${Promise.resolve("async magic")}</div>`.render()
    // "<div>async magic</div>"
  ```

### 🪄 organize snippets across modules.
- **`snippets/header.ts`**  
    note how the `orb.url` is relative to *this* module.
    ```ts
    import {template, html} from "@e280/scute"

    export const header = template(import.meta.url, async orb => html`
      <header>
        <h1>scute is good</h1>
        <img alt="" src="${orb.url("../images/turtle.webp")}"/>
      </header>
    `)
    ```
- **`index.html.ts`**  
    note that `orb.include` keeps the snippet's relative pathing happy.
    ```ts
    import {template, html} from "@e280/scute"
    import {header} from "./snippets/header.js"

    export default template(import.meta.url, async orb => html`
      <!doctype html>
      <html>
        <head><title>scute</title></head>
        <body>
          ${orb.include(header)}
        </body>
      </html>
    `)
    ```



<br/><br/>
<a id="orb"></a>

## 🔮 orb, paths, urls.

every template gets an orb.

for the following examples, let's assume we're working on our snippet in `s/snippets/header.ts`

### 🔮 orb utilities.
- **`orb.include(snippet)`** is for nesting a template into this one.
    - it gives the snippet a new orb, which inherits some relative pathing info.
- **`orb.raw("style.css")`** loads the file and wraps its content in `html.raw`.
    > 🚨 *this allows injection attacks, trusted content only!*

### 🔮 orb url helpers.
- **`orb.url("style.css")` makes a url string.**
    - we're specifying `style.css` from our current module's perspective.
    - the resulting url is from our output file's perspective.
    - eg, we get `snippets/style.css`.
    - add `{rooted: true}` to get the url from server root, eg `/snippets/style.css`.
- **`orb.hashUrl("style.css")` make a url, with a content-version hash for cache-busting.**
    - eg, we get `snippets/style.css?v=f10b60cfec51`.
    - add `{rooted: true}` to get the url from server root, eg `/snippets/style.css?v=f10b60cfec51`.

### 🔮 orb has three `Path` instances.
- **orb.root,** path to your out directory, eg `dist/`.
- **orb.module,** path to your current template module, eg `dist/snippets/header.js`.
- **orb.output,** path to the destination file, eg `dist/index.html.js`.

### 🔮 a `Path` represents a cwd-relative filesystem path.
- **`orb.root("style.css")`,** make a new path pointing at `dist/style.css`.
- **`orb.module("style.css")`,** make a new path pointing at `dist/snippets/style.css`.
- **`orb.output("style.css")`,** make a new path pointing at `dist/style.css`.

### 🔮 `Path` is a little composable path helper.
- **`new Path("dist/snippets/")`,** make a new path relative to cwd.
- **`path("../main.css")`,** relative navigation, creates a new Path instance.
- **`path.url(anotherPath)`,** relative url from this path to another.
- 🧭 **paths care about trailing slashes.**
    - ✅ `path("images/")("banner.png")` -> `dist/images/banner.png`
    - ❌ `path("images")("banner.png")` -> `dist/banner.png`

### 🔮 with paths, we can point at any place, from anywhere.
- **`orb.output.url(orb.root("images/banner.png"))`**
    - `orb.root` makes a Path that points at the banner image, from the perspective of root (`dist/`).
        - the Path's path is `dist/images/banner.png`.
    - `orb.output.url` makes a relative url pointing at that image, from the perspective of the output file (`dist/snippets/header.js`).
        - the returned url is `../images/banner.png`
- **notice that orb.url is a shortcut for this form:**
    - `orb.output.url(orb.module("style.css"))`
    - this is the common case, where you want to specify an output-relative url by providing a module-relative location.

### 🔮 we export file functions that support Path.
- **`read(path)`,** read a utf8 text file.
- **`write(path, data)`,** write text, Html, or Uint8Array.
- **`readJson(path)`,** read and parse json file.
- **`writeJson(path, json)`,** write json file.
- **`list(path)`,** list directory contents, get back `{files, dirs}`.
- **`packageVersion()`,** read version string from your `package.json`.



<br/><br/>
<a id="blog"></a>

## 🪶 blog, exe, markdown posts.

### 🪶 `exe` executable scripts
- **your `.exe.js` modules will be automatically executed.**  
    the default export must be an `exe` like this:
    ```ts
    import {exe, write} from "@e280/scute"

    export default exe(import.meta.url, async orb => {
      await write(orb.root("hello.txt"), "hello world")
    })
    ```
    - exe scripts get their own `orb`!
    - this is for like, doing custom logic like in a `blog.exe.ts` to read markdown files and emit pages for each post, etc.
    - exe scripts run after bundling and copying, but before page templates are rendered.

### 🪶 organizing your posts

give every post its own directory, containing a `post.md` and any associated assets:

```text
posts/
  hello-world/
    post.md
    banner.webp
    social.png
  another-post/
    post.md
```

`post.md` starts with toml frontmatter surrounded by `+++`, followed by markdown:

```markdown
+++
slug = "hello-world"
time = 1796860800000
author = "chase"
title = "hello world"
summary = "my very first blog post."
tags = ["devlog", "web"]
+++

hello, internet!

this is **markdown**, and scute will turn it into html.
```

- `time` is a unix timestamp in milliseconds (eg, from `Date.now()`).
- `banner`, `social`, and `draft` are optional frontmatter fields.
- if no `banner` or `social` is specified, scute looks for images named `banner` or `social` with an avif, webp, png, jpg, jpeg, svg, or gif extension in the post directory.
- set `draft = true` to hide a work-in-progress post from the default loader.

### 🪶 loading posts

```ts
import {loadPosts} from "@e280/scute"

const posts = await loadPosts("posts/")
const allPosts = await loadPosts("posts/", {drafts: true})
```

`loadPosts` accepts a string or Way, reads `post.md` from each immediate subdirectory, and returns an array of `Post` objects, newest first. duplicate slugs throw an error. each post contains the frontmatter, its directory (`dir`), and rendered html (`content`).

you can use the posts however you like, eg a listing in an exe script:

```ts
import {exe, html, write, loadPosts} from "@e280/scute"

export default exe(import.meta.url, async orb => {
  const posts = await loadPosts("posts/")

  await write(orb.root("blog/index.html"), html`
    <!doctype html>
    <html>
      <head><title>my blog</title></head>
      <body>
        <h1>my blog</h1>
        ${posts.map(post => html`
          <article>
            <h2>${post.title}</h2>
            <p>${post.summary}</p>
            ${html.raw(post.content)}
          </article>
        `)}
      </body>
    </html>
  `)
})
```

🚨 markdown is rendered with raw html enabled. only load trusted posts, and use `html.raw(post.content)` when you deliberately want to insert the rendered markup.

these utilities don't impose a blog layout or automatically publish posts or copy their assets for you. that's up to your templates and scripts.

### 🪶 social cards

`websiteCard` and `articleCard` generate open graph metadata for link previews.

```ts
import {html, articleCard} from "@e280/scute"

html`<head>
  ${articleCard({
    title: post.title,
    description: post.summary,
    siteName: "my blog",
    url: "https://example.com/blog/hello-world/",
    image: "https://example.com/blog/hello-world/social.png",
    section: "blog",
    publishedTime: post.time,
    tags: post.tags,
  })}
</head>`
```

`websiteCard` sets `og:type` to `website`; `articleCard` sets it to `article` and supports article sections, publication timestamps (milliseconds), and tags. use full public urls for the canonical page and preview image when supplying them.



<br/><br/>
<a id="scute"></a>

## 🐢 scute cli
> *zero-config build tool and static site generator*

- `scute` builds your project.
- `scute -v` for verbose mode so you can see what's up.
- `scute -vw` for watch mode (does an initial build, then rebuilds on changes).
- `scute --help` for all the options.

### 🐢 how it builds

scute looks in the input directories and/or output directory, depending on the step, and does the following in order:

1. bundles `*.bundle.js` modules into `*.bundled.js` with esbuild.
2. copies matching assets (css, images, json, etc) from input to output.
3. executes `*.exe.js` scripts.
4. renders `*.html.js` templates into `*.html` pages.

`console.log` and errors from your templates and exe scripts are forwarded to your terminal.

scute doesn't compile typescript for you. if you write typescript, compile it into javascript first. we like to compile from `src/` into `dist/`, then let scute do its thing.

### 🐢 input and output directories

by default, scute uses `src/` and `dist/`. you can customize these directories:

```sh
scute --in="src,assets" --out="public"
```

if you're a fellow e280 weirdo who likes `s/` and `x/`, just add `-e`:

```sh
scute -evw
```

`-e` is shorthand for `--e280`, which changes the defaults to `s/` and `x/`. explicit `--in` and `--out` options still win.

### 🐢 options

| option | default | what it does |
| --- | --- | --- |
| `--watch`, `-w` | off | watch mode |
| `--in` | `src` | input directories, comma separated |
| `--out` | `dist` | output directory |
| `--bundle` | `yes` | bundle `.bundle.js` modules |
| `--copy` | see below | files to copy, semicolon separated globs |
| `--html` | `yes` | build `.html.js` templates |
| `--exe` | `yes` | execute `.exe.js` scripts |
| `--splitting` | `yes` | split bundle dynamic imports into chunks |
| `--sourcemap` | `yes` | emit bundle source maps |
| `--minify` | `yes` | minify bundles |
| `--debounce` | `100` | watch debounce in milliseconds |
| `--exclude` | none (extra) | files to ignore, semicolon separated globs |
| `--verbose`, `-v` | off | log info about what's happening |
| `--also-watch` | `node_modules` | additional directories to watch, comma separated |
| `--e280`, `-e` | off | assume `s/` and `x/` defaults |

by default, `--copy` matches:

```text
**/*.{css,woff2,json,txt,xml,csv,wasm,webmanifest,png,svg,webp,avif,jpg,jpeg,ico,webm,ogg,mp4,m4a}
```

for example, disable minification or customize copied files:

```sh
scute --minify=no
scute --copy="**/*.css;**/*.json;**/*.avif"
```

bundle output names are always `.bundled.js`, regardless of whether minification is enabled.



<br/><br/>

*~ by https://e280.org/ ~*

