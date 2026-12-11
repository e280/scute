
import {isString} from "@e280/stz"
import {read} from "./path/io.js"
import {html} from "./html-fn.js"
import {Path} from "./path/path.js"
import {TemplateFn} from "./types.js"
import {rootify} from "./tools/urlify.js"
import {hashVersion} from "./tools/hash.js"

export class Orb {

	/** output directory (probably the server root), eg "dist/". */
	readonly root

	/** currently-executing javascript module, eg "x/partials/header.html.ts". */
	readonly module

	/** expected output location for the content, eg "x/index.html". */
	readonly output

	constructor(
			root: string | Path,
			module: string | Path,
			output: string | Path,
		) {
		this.root = new Path(root)
		this.module = new Path(module)
		this.output = new Path(output)
	}

	#resolve = (p: string | Path) => isString(p) ? this.module(p) : p

	/** generate a browser url. */
	url = (p: string | Path, {rooted = false} = {}) => {
		const way = this.#resolve(p)
		return rooted
			? rootify(this.root.url(way))
			: this.output.url(way)
	}

	/** generate a browser url with a content hash query param. */
	hashUrl = async(p: string | Path, {rooted = false} = {}) => {
		const way = this.#resolve(p)
		const url = this.url(way, {rooted})
		return `${url}?v=${await hashVersion(way.value)}`
	}

	/** insert a template, passing the relevant pathing information. */
	include = async(template: TemplateFn) => template(this)

	/** raw injection of html content without sanitization. */
	raw = async(p: string | Path) => html.raw(await read(this.#resolve(p)))
}

