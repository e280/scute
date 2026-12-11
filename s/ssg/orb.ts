
import {normalize} from "path/posix"
import {Way} from "./way/way.js"
import {inject} from "./way/io.js"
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

	/** shorthand for module.url (module is the most commonly-desired reference point for urls). */
	url = (p: string | Way) => this.module.url(p)

	/** shorthand for module.hashUrl (module is the most commonly-desired reference point for urls). */
	hashUrl = async(p: string | Way) => this.module.hashUrl(p)


	/** prepare a url from the server root, including leading slash, eg "/images/banner.png". */
	rootUrl = (way: Way) => normalize("/" + this.root.url(way))

	/** prepare a hashUrl from the server root, including leading slash, eg "/images/banner.png?v=f12f9da2a7e99". */
	rootHashUrl = async(way: Way) => normalize("/" + await this.root.hashUrl(way))

	/** raw injection of html content without sanitization. */
	inject = async(p: string) => inject(this.module(p))

	/** insert a template, passing the relevant pathing information. */
	place = async(template: TemplateFn) => template(this)
}

