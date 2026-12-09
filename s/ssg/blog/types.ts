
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

export type CatalogPost = PostMeta & {
	url: string
}

export type Catalog = {
	posts: [number, CatalogPost][]
	byTag: [string, number[]][]
}

