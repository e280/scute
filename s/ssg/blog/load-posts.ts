
import {join} from "node:path"
import {readFile} from "node:fs/promises"

import {Post} from "./types.js"
import {list} from "../tools/list.js"
import {parsePostMd} from "./utils/parse-post-md.js"
import {byTime} from "../tools/by-time.js"

const standard = {
	post: "post.md",
	banner: "banner.webp",
}

export async function loadPosts(postsDir: string, {drafts = false} = {}) {
	const slugs = new Set<string>()
	const {dirs} = await list(postsDir)

	const posts = await Promise.all(dirs.map(async name => {
		const dir = join(postsDir, name)
		const {files} = await list(dir)

		const {meta, content} = parsePostMd(
			await readFile(join(dir, standard.post), "utf8")
		)

		const post: Post = {...meta, dir, content}

		post.image ??= files.includes(standard.banner)
			? standard.banner
			: undefined

		if (slugs.has(post.slug))
			throw new Error(`dupe slug: "${post.slug}"`)

		slugs.add(post.slug)
		return post
	}))

	return posts
		.filter(p => drafts ? true : !p.draft)
		.sort(byTime)
}

