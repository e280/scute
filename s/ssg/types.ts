
import {Orb} from "./orb.js"
import {Html} from "./html.js"
import {Path} from "./path/path.js"

export type Pathing = {
	root: string | Path
	output: string | Path
}

/** open graph protocol social card, see https://ogp.me/ */
export type WebsiteCard = {

	/** primary title */
	title: string

	/** one or two sentence description */
	description: string

	/** brand name this content belongs to */
	siteName?: string

	/** hex color code (not actually part of the open graph protocol, might be a discord-specific thing) */
	themeColor?: string

	/** full url to the poster image */
	image?: string

	/** canonical perma-url to this content */
	url?: string
}

export type ArticleCard = {

	/** article section string, like "blog" */
	section?: string

	/** article published time */
	publishedTime?: number

	/** article tags */
	tags?: string[]

} & WebsiteCard

export type SocialCard = {type?: string} & ArticleCard & WebsiteCard

/** open graph protocol social card, of type "website", see https://ogp.me/ */
export function asSocialCard(card: SocialCard) {
	return card
}

export type HtmlOptions = {
	strings: TemplateStringsArray | string[]
	values: any[]
}

export type RenderFn = (orb: Orb) => Promise<Html>
export type TemplateFn = (pathing: Pathing) => Promise<Html>

export type ExeFn = (orb: Orb) => Promise<void>
export type ExeReadyFn = (pathing: Pathing) => Promise<void>

