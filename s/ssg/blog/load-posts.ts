
import {join} from "node:path"
import {readFile} from "node:fs/promises"

import {Post} from "./types.js"
import {list} from "../tools/list.js"
import {byTime} from "./utils/by-time.js"
import {allowDrafts} from "./utils/allow-drafts.js"
import {parsePostMd} from "./utils/parse-post-md.js"
import {forbidDuplicates} from "./utils/forbid-duplicates.js"

const standard = {
	post: "post.md",
	banner: "banner.webp",
}

export async function loadPosts(postsDir: string, {drafts = false} = {}) {
	const {dirs} = await list(postsDir)

	const posts = await Promise.all(dirs.map(async name => {
		const dir = join(postsDir, name)
		const {files} = await list(dir)

		const postMd = await readFile(join(dir, standard.post), "utf8")
		const {meta, content} = parsePostMd(postMd)
		const post: Post = {...meta, dir, content}

		post.image ??= files.includes(standard.banner)
			? standard.banner
			: undefined

		return post
	}))

	return posts
		.filter(allowDrafts(drafts))
		.map(forbidDuplicates())
		.sort(byTime)
}

