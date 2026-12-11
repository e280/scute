
import {guarantee} from "@e280/stz"
import {Catalog, Post} from "../types.js"

export function makeCatalog(url: string, posts: Post[]): Catalog {
	const tags = new Map<string, Set<number>>()

	for (const [index, post] of posts.entries())
		for (const tag of post.tags)
			guarantee(tags, tag, () => new Set())
				.add(index)

	return {
		url,
		posts: posts.map(post => ({
			author: post.author,
			slug: post.slug,
			summary: post.summary,
			time: post.time,
			title: post.title,
			banner: post.banner,
			social: post.social,
		})),
		tags: [...tags].map(([tag, set]) => [tag, [...set]]),
	}
}

