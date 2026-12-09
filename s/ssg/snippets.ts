
import {isHappy} from "@e280/stz"
import {html} from "./html-fn.js"
import {ArticleCard, WebsiteCard} from "./types.js"

export const utf8 = () => html`<meta charset="utf-8"/>`
export const viewport = () => html`<meta name="viewport" content="width=device-width,initial-scale=1"/>`
export const darkreaderDisable = () => html`<meta name="darkreader-lock"/>`
export const favicon = (href: string) => html`<link rel="icon" href="${href}"/>`

export const svgEmoji = (emoji: string) => html`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>${emoji}</text></svg>`

export const dataSvgEmoji = (emoji: string) => html`data:image/svg+xml,${svgEmoji(emoji)}`

/** open graph protocol social card, see https://ogp.me/ */
export const socialCard = (card: {type?: string} & WebsiteCard & ArticleCard) => html`
	<meta property="og:type" content="${card.type ?? 'website'}"/>
	<meta property="og:title" content="${card.title}"/>
	<meta property="og:description" content="${card.description}"/>

	${isHappy(card.siteName)
		? html`<meta property="og:site_name" content="${card.siteName}"/>`
		: null}

	${isHappy(card.themeColor)
		? html`<meta name="theme-color" content="${card.themeColor}"/>`
		: null}

	${isHappy(card.image)
		? html`<meta property="og:image" content="${card.image}"/>`
		: null}

	${isHappy(card.url)
		? html`<meta property="og:url" content="${card.url}"/>`
		: null}

	${isHappy(card.section)
		? html`<meta property="article:section" content="${card.section}"/>`
		: null}

	${isHappy(card.publishedTime)
		? html`<meta property="article:published_time" content="${new Date(card.publishedTime).toISOString()}"/>`
		: null}

	${isHappy(card.tags)
		? card.tags.map(tag => html`<meta property="article:tag" content="${tag}"/>`)
		: null}
`

export const websiteCard = (card: WebsiteCard) => socialCard({...card, type: "website"})
export const articleCard = (card: ArticleCard) => socialCard({...card, type: "article"})

