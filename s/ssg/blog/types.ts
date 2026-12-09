
export type PostMeta = {
	slug: string
	time: number
	author: string
	title: string
	summary: string
	tags: string[]
	image?: string
	draft?: boolean
}

export type Post = PostMeta & {
	dir: string
	content: string
}

export type CatalogPost = PostMeta & {
	url: string
}

export type Catalog = {
	posts: [number, {url: string, post: Post}][]
	byTag: [string, number[]][]
}

