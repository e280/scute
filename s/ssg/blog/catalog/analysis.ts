
import {guarantee} from "@e280/stz"
import {BlogCatalog, PostBrief} from "../types.js"

export class BlogAnalysis {
	#postsByTag = new Map<string, Set<PostBrief>>()
	#tagsByPost = new Map<PostBrief, Set<string>>()

	constructor(readonly catalog: BlogCatalog) {
		for (const [tag, indices] of catalog.tags) {
			const posts = guarantee(this.#postsByTag, tag, () => new Set())

			for (const index of indices) {
				const post = catalog.posts[index]

				posts.add(post)
				guarantee(this.#tagsByPost, post, () => new Set()).add(tag)
			}
		}
	}

	tags(post: PostBrief) {
		return this.#tagsByPost.get(post) ?? new Set()
	}

	postsByTag(tag: string) {
		return this.#postsByTag.get(tag) ?? new Set()
	}

	url(post: PostBrief) {
		return new URL(`${post.slug}/`, this.catalog.url).href
	}
}

