
import {normalize} from "path/posix"
import {Way} from "./way/way.js"
import {inject} from "./way/io.js"
import {TemplateFn} from "./types.js"

export class Orb {
	readonly root
	readonly module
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

	// url = (p: string) => this.module.url(p)
	// hashUrl = async(p: string) => this.module.hashUrl(p)

	rootUrl = (way: Way) => normalize("/" + this.root.url(way))
	rootHashUrl = async(way: Way) => normalize("/" + await this.root.hashUrl(way))

	inject = async(p: string) => inject(this.output(p))
	place = async(template: TemplateFn) => template(this)
}

