
import {isString} from "@e280/stz"
import {dirname, join, relative} from "node:path"
import {urlify} from "../tools/urlify.js"
import {posixly} from "../tools/posixly.js"
import {hashVersion} from "../tools/hash.js"

const sep = "/"

export interface Path {
	(...pathParts: string[]): Path
}

export class Path {
	readonly value: string

	constructor(p: string | Path) {
		this.value = posixly(p.toString())

		const way: Path = Object.setPrototypeOf(
			(...parts: string[]) => way.at(...parts),
			new.target.prototype,
		)

		return Object.assign(way, this)
	}

	toString() {
		return this.value
	}

	get dir() {
		return this.value.endsWith(sep)
			? this.value
			: dirname(this.value) + sep
	}

	at(...pathParts: string[]) {
		return new Path(join(this.dir, ...pathParts))
	}

	/** get relative path string from this way to another. */
	to(p: Path) {
		const target = p.toString()
		const path = relative(this.dir, target)
		return target.endsWith(sep)
			? (path || ".") + sep
			: path
	}

	/** get relative path string to this way from another. */
	from(p: Path) {
		return new Path(p.toString()).to(this)
	}

	/** produce a url from this way to another. */
	url(p: string | Path) {
		const target = isString(p) ? this.at(p) : p
		return urlify(this.to(target))
	}

	/** produce a hashUrl from this way to another. */
	async hashUrl(p: string | Path) {
		const target = isString(p) ? this.at(p) : p
		return `${this.url(target)}?v=${await hashVersion(target.value)}`
	}
}

