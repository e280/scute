
import {normalize} from "node:path/posix"
import {Way} from "./way/way.js"
import {read} from "./way/io.js"
import {html} from "./html-fn.js"
import {TemplateFn} from "./types.js"
import { isString } from "@e280/stz"
import { hashVersion, rootify } from "./tools/urlify.js"

export class Orb {

	/** output directory (probably the server root), eg "dist/". */
	readonly root

	/** currently-executing javascript module, eg "x/partials/header.html.ts". */
	readonly module

	/** expected output location for the content, eg "x/index.html". */
	readonly output

	constructor(
			root: string | Way,
			module: string | Way,
			output: string | Way,
		) {
		this.root = new Way(root)
		this.module = new Way(module)
		this.output = new Way(output)
	}

	#resolve = (p: string | Way) => isString(p) ? this.module(p) : p

	/** generate a browser url. */
	url = (p: string | Way, {rooted = false} = {}) => {
		const way = this.#resolve(p)
		return rooted
			? rootify(this.root.url(way))
			: this.output.url(way)
	}

	/** generate a browser url with a content hash query param. */
	hashUrl = async(p: string | Way, {rooted = false} = {}) => {
		const way = this.#resolve(p)
		const url = this.url(way, {rooted})
		return `${url}?v=${await hashVersion(way.path)}`
	}

	/** insert a template, passing the relevant pathing information. */
	include = async(template: TemplateFn) => template(this)

	/** raw injection of html content without sanitization. */
	raw = async(p: string) => html.raw(await read(this.module(p)))
}

