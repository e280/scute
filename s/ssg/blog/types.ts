
export type PostMeta = {
	slug: string
	time: number
	author: string
	title: string
	summary: string
	tags: string[]
	banner?: string
	social?: string
	draft?: boolean
}

export type Post = PostMeta & {
	dir: string
	content: string
}

export type PostBrief = {
	time: number
	slug: string
	author: string
	title: string
	summary: string
	banner?: string
	social?: string
}

export type BlogCatalog = {

	/** url of blog root, eg "https://e280.org/b/" */
	url: string

	/** listing of all blog posts, newest first. */
	posts: PostBrief[]

	/** tag assignments to posts. */
	tags: [tag: string, postIndex: number[]][]
}

