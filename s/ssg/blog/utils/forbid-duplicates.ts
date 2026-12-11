
import {Post} from "../types.js"

export function forbidDuplicates() {
	const slugs = new Set<string>()

	return (post: Post) => {
		if (slugs.has(post.slug))
			throw new Error(`duplicate slug: "${post.slug}"`)

		slugs.add(post.slug)
		return post
	}
}

