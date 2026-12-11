
import {Orb} from "../orb.js"
import {Post} from "./types.js"
import {TemplateFn} from "../types.js"
import {loadPosts} from "./load-posts.js"

export async function makeBlog(o: {
		orb: Orb
		root: string
		makePostPage: (post: Post) => TemplateFn
		makeIndexPage: (posts: Post[]) => TemplateFn
	}) {

	// const posts = await loadPosts(o.orb.path(o.root))

	// TODO: todo
}

