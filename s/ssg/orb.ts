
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

	url = (p: string) => this.output.url(p)
	hashUrl = async(p: string) => this.output.hashUrl(p)

	rootUrl = (p: string) => normalize("/" + this.root.url(this.output(p)))
	rootHashUrl = async(p: string) => normalize("/" + await this.root.hashUrl(this.output(p)))

	inject = async(p: string) => inject(this.output(p))
	place = async(template: TemplateFn) => template(this)
}

