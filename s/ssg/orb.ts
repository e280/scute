
import {normalize} from "node:path/posix"
import {Way} from "./way/way.js"
import {read} from "./way/io.js"
import {html} from "./html-fn.js"
import {TemplateFn} from "./types.js"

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

	/** make an output-relative url to a path that is module-relative. */
	url = (p: string) => this.output.url(this.module(p))

	/** make an output-relative hashUrl to a path that is module-relative. */
	hashUrl = async(p: string) => this.output.hashUrl(this.module(p))

	/** prepare a url from the server root, including leading slash, eg "/images/banner.png". */
	rootUrl = (way: Way) => normalize("/" + this.root.url(way))

	/** prepare a hashUrl from the server root, including leading slash, eg "/images/banner.png?v=f12f9da2a7e99". */
	rootHashUrl = async(way: Way) => normalize("/" + await this.root.hashUrl(way))

	/** raw injection of html content without sanitization. */
	raw = async(p: string) => html.raw(await read(this.module(p)))

	/** insert a template, passing the relevant pathing information. */
	include = async(template: TemplateFn) => template(this)
}

