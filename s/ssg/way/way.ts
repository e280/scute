
import {isString} from "@e280/stz"
import {dirname, join, relative, sep} from "node:path/posix"
import {hashVersion, urlify} from "../tools/urlify.js"

export interface Way {
	(...pathParts: string[]): Way
}

export class Way {
	readonly path: string

	constructor(p: string | Way) {
		this.path = p.toString()

		const way: Way = Object.setPrototypeOf(
			(...parts: string[]) => way.at(...parts),
			new.target.prototype,
		)

		return Object.assign(way, this)
	}

	toString() {
		return this.path
	}

	get dir() {
		return this.path.endsWith(sep)
			? this.path
			: dirname(this.path) + sep
	}

	at(...pathParts: string[]) {
		return new Way(join(this.dir, ...pathParts))
	}

	/** get relative path string from this way to another. */
	to(p: Way) {
		const target = p.toString()
		const path = relative(this.dir, target)
		return target.endsWith(sep)
			? (path || ".") + sep
			: path
	}

	/** get relative path string to this way from another. */
	from(p: Way) {
		return new Way(p.toString()).to(this)
	}

	/** produce a url from this way to another. */
	url(p: string | Way) {
		const target = isString(p) ? this.at(p) : p
		return urlify(this.to(target))
	}

	/** produce a hashUrl from this way to another. */
	async hashUrl(p: string | Way) {
		const target = isString(p) ? this.at(p) : p
		return `${this.url(target)}?v=${await hashVersion(target.path)}`
	}
}

