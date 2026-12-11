
<div align="center"><img alt="" width="256" src="https://i.imgur.com/Gm7Bj6q.png"/></div>

# 🐢 scute
> *buildy bundly buddy for making websites.*

```sh
npm install --save-dev @e280/scute
```

**scute** is the cute way to make websites in typescript. just look at that little turtle. *awww.*
- 🪄 [**#html,**](#html) templating.
- 🔮 [**#orb,**](#orb) paths, urls.
- 🪶 [**#blog,**](#blog) exe, markdown posts.
- 🐢 [**#scute,**](#scute) static site generator cli.

also use these tools for a cozy workflow:
- 🐙 [**@e280/octo,**](https://github.com/e280/octo) terminal multiplexer.
- 💅 [**@e280/hottie,**](https://github.com/e280/hottie) hot-reloading http server.



<br/><br/>
<a id="html"></a>

## 🪄 html, templating.

### 🪄 make your homepage.
- **`src/index.html.ts`**  
    scute cli auto-builds modules with a `.html.js` extension, expecting a `template` default export.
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

for the following examples, let's assume we're working on our snippet in `src/snippets/header.ts`.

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
- **orb.output,** path to the destination file, eg `dist/index.html`.

### 🔮 a `Path` represents a cwd-relative filesystem path.
- **`orb.root("style.css")`,** make a new path pointing at `dist/style.css`.
- **`orb.module("style.css")`,** make a new path pointing at `dist/snippets/style.css`.
- **`orb.output("style.css")`,** make a new path pointing at `dist/style.css`.

### 🔮 `Path` is a little composable path helper.
- **`new Path("dist/snippets/")`,** make a new path relative to cwd.
    - `dist/snippets/`
- **`path("../main.css")`,** relative navigation, creates a new Path instance.
    - `dist/main.css`
- **`path.url(new Path("dist/images/banner.png"))`,** relative url from this path to another.
    - `../images/banner.png`
- 🧭 **paths care about trailing slashes.**
    - ❌ `path("../images")("banner.png")` -> `dist/banner.png`
    - ✅ `path("../images/")("banner.png")` -> `dist/images/banner.png`

### 🔮 with paths, we can point at any place, from anywhere.
- **`orb.output.url(orb.module("style.css"))`**
    - `orb.root` makes a Path that points at the css, from the perspective of the module (`dist/snippets/header.js`).
    - `orb.output.url` makes a relative url to that image, from the perspective of the output file (`dist/index.html`).
    - the returned url is `snippets/style.css`
    - notice that this form of `orb.output` and `orb.module` is the default for the `orb.url` shorthand -- it's the common case, that you want to make output-relative urls by providing module-relative paths.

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

### 🪶 `exe` executable scripts.
- **scute cli auto-executes any `.exe.js` modules it finds.**  
    the default export must be an `exe` like this:
    ```ts
    import {exe, write} from "@e280/scute"

    export default exe(import.meta.url, async orb => {
      await write(orb.root("hello.txt"), "hello world")
    })
    ```
    - exe scripts get an `orb`.
    - exe scripts are for running custom logic, like say, a `blog.exe.ts` which reads markdown files and emits pages.
    - exe scripts run after bundling and copying, but before page templates are rendered.

### 🪶 organizing your posts.

give every post its own directory, containing a `post.md` and any associated assets:

```text
posts/
  1/
    post.md <-- post contents and toml metadata
    banner.webp <-- big wide banner image
    social.png <-- square image for social media cards
  2/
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

### 🪶 loading posts.

```ts
import {loadPosts} from "@e280/scute"

const posts = await loadPosts("posts/")
const allPosts = await loadPosts("posts/", {drafts: true})
```

`loadPosts` accepts a string or Path, reads `post.md` from each immediate subdirectory, and returns an array of `Post` objects, newest first. duplicate slugs throw an error. each post contains the frontmatter, its directory (`dir`), and rendered html (`content`).

you can use the posts however you like, eg a listing in an exe script:

```ts
import {exe, html, write, loadPosts} from "@e280/scute"

export default exe(import.meta.url, async orb => {
  const posts = await loadPosts("posts/")

  await write(orb.root("blog/index.html"), html`
    <!doctype html>
    <html>
      <head>
        <title>my blog</title>
        ${articleCard({
          section: "blog",
          publishedTime: post.time,
          tags: post.tags,
          title: post.title,
          description: post.summary,
          siteName: "my blog",
          url: "https://example.com/blog/hello-world/",
          image: "https://example.com/blog/hello-world/social.png",
        })}
      </head>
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

🚨 raw html is allowed in the markdown posts — you'd better trust the author!



<br/><br/>
<a id="scute"></a>

## 🐢 scute cli
> *zero-config build tool and static site generator.*

- `scute` build your project.
- `scute -v` for verbose mode.
- `scute -vw` run watch mode.
- `scute --help` to see all options.

```
🐢 scute {params}
  readme https://github.com/e280/scute
  zero-config static site generator
  - bundles .bundle.js files with esbuild
  - copies files like .css and .json
  - builds .html.js template files
  - executes .exe.js scripts

  --watch, -w, flag boolean
    watch mode

  --in, optional string-list
    dirs to read from. (comma separated, defaults to "src")

  --out, optional string
    output dir. (defaults to "dist")

  --bundle, default boolean yes
    bundle files with extension ".bundle.js".

  --copy, default string-list **/*.{css,woff2,json,txt,xml,csv,wasm,webmanifest,png,svg,webp,avif,jpg,jpeg,ico,webm,ogg,mp4,m4a}
    files to copy verbatim from in to out dirs. semicolon separated globs.

  --html, default boolean yes
    build template modules with extension ".html.js".

  --exe, default boolean yes
    execute script modules with extension ".exe.js".

  --splitting, default boolean yes
    split bundle dynamic imports into chunks. (esbuild option)

  --sourcemap, default boolean yes
    emit bundle source map. (esbuild option)

  --minify, default boolean yes
    minify bundles. (esbuild option)

  --debounce, default number 100
    milliseconds to wait before watch routine build.

  --exclude, optional string-list
    files to ignore. semicolon separated globs.

  --verbose, -v, flag boolean
    log info about what's happening.

  --also-watch, default string-list node_modules
    add more directories to the watch routine. comma separated.

  --e280, -e, flag boolean
    assume e280 defaults. --in=s --out=x
```

### 🐢 how it do.

scute looks through all directories (--in and --out), and:
1. bundles `*.bundle.js` modules into `*.bundled.js` with esbuild.
2. copies matching assets (css, images, json, etc) from --in to --out.
3. executes `*.exe.js` scripts.
4. renders `*.html.js` templates into `*.html` pages.

scute doesn't compile typescript for you. if you write typescript, compile it into javascript first, then let scute do its thing.



<br/><br/>

*~ by https://e280.org/ ~*

