
import {join} from "node:path"
import {cp} from "node:fs/promises"

import {Post} from "./types.js"
import {Path} from "../path/path.js"
import {TemplateFn} from "../types.js"
import {loadPosts} from "./load-posts.js"
import {makeBlogCatalog} from "./catalog/make.js"
import {list, write, writeJson} from "../path/io.js"

export async function writeBlog(o: {
		url: string
		drafts?: boolean
		root: Path
		blogRoot: Path
		renderPostPage: (post: Post) => TemplateFn
		renderIndexPage: (posts: Post[]) => TemplateFn
	}) {

	const {root, blogRoot} = o
	const getPostOutput = (post: Post) => blogRoot(post.slug, "index.html")
	const postsDir = blogRoot("posts/")
	const indexPath = blogRoot("index.html")

	// load posts.
	const posts = await loadPosts(postsDir, {drafts: o.drafts})

	// copy post directory files, except for post.md.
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
		await write(output, await o.renderPostPage(post)({root, output}))
	}

	// write the blog index page.
	await write(indexPath, await o.renderIndexPage(posts)({root, output: indexPath}))

	// write the catalog.json.
	await writeJson(blogRoot("catalog.json"), makeBlogCatalog(o.url, posts))
}

