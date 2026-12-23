
import {join} from "node:path"
import {cp} from "node:fs/promises"

import {Orb} from "../orb.js"
import {Post} from "./types.js"
import {Path} from "../path/path.js"
import {TemplateFn} from "../types.js"
import {loadPosts} from "./load-posts.js"
import {makeBlogCatalog} from "./catalog/make.js"
import {list, write, writeJson} from "../path/io.js"

export async function writeBlog(o: {
		orb: Orb
		url: string
		drafts?: boolean
		sourceRoot: string | Path
		renderPostPage: (post: Post) => TemplateFn
		renderIndexPage: (posts: Post[]) => TemplateFn
	}) {

	const {orb, drafts = false} = o
	const getPostOutput = (post: Post) => orb.module(post.slug, "index.html")
	const postsDir = join(o.sourceRoot.toString(), orb.root.to(orb.module("posts")))
	const indexPath = orb.module("index.html")

	// load posts.
	const posts = await loadPosts(postsDir, {drafts})

	// copy all files, except for post.md.
	for (const post of posts) {
		const {files, dirs} = await list(post.dir)
		const output = getPostOutput(post)

		for (const entry of [...files, ...dirs]) {
			if (entry !== "post.md")
				await cp(
					join(post.dir, entry),
					output(entry).toString(),
					{recursive: true},
				)
		}
	}

	// write each post html page.
	for (const post of posts) {
		const output = getPostOutput(post)
		await write(output, await o.renderPostPage(post)({root: orb.root, output}))
	}

	// write the blog index page.
	await write(indexPath, await o.renderIndexPage(posts)({root: orb.root, output: indexPath}))

	// write the catalog.json.
	await writeJson(orb.module("catalog.json"), makeBlogCatalog(o.url, posts))
}

