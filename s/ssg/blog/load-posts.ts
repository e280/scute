
import {join} from "node:path"
import {readFile} from "node:fs/promises"

import {Post} from "./types.js"
import {Path} from "../path/path.js"
import {list} from "../path/io.js"
import {byTime} from "./utils/by-time.js"
import {allowDrafts} from "./utils/allow-drafts.js"
import {parsePostMd} from "./utils/parse-post-md.js"
import {forbidDuplicates} from "./utils/forbid-duplicates.js"

const standard = {
	post: "post.md",
	banner: /^banner\.(avif|webp|png|jpe?g|svg|gif)$/i,
	social: /^social\.(avif|webp|png|jpe?g|svg|gif)$/i,
}

export async function loadPosts(path: string | Path, {drafts = false} = {}) {
	path = path.toString()
	const {dirs} = await list(path)

	const posts = await Promise.all(dirs.map(async name => {
		const dir = join(path, name)
		const {files} = await list(dir)

		const postMd = await readFile(join(dir, standard.post), "utf8")
		const {meta, content} = parsePostMd(postMd)
		const post: Post = {...meta, dir, content}

		post.banner ??= files.find(file => standard.banner.test(file))
		post.social ??= files.find(file => standard.social.test(file))
		return post
	}))

	return posts
		.map(forbidDuplicates())
		.filter(allowDrafts(drafts))
		.sort(byTime)
}

