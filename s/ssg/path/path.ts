
import {isString} from "@e280/stz"
import {dirname, isAbsolute, join, normalize, relative, sep} from "node:path"
import {urlify} from "../tools/urlify.js"
import {hashVersion} from "../tools/hash.js"
import {preserveDirectory} from "../tools/preserve-directory.js"

export interface Path {
	(...pathParts: string[]): Path
}

export class Path {

	/** make a path and add a trailing slash if necessary. */
	static dir(p: string | Path) {
		return new this(join(p.toString() || ".", sep))
	}

	readonly value: string

	constructor(p: string | Path) {
		this.value = normalize(preserveDirectory(p.toString()))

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
		if (this.value.endsWith(sep))
			return this.value
		const dir = dirname(this.value)
		return dir.endsWith(sep)
			? dir
			: dir + sep
	}

	at(...pathParts: string[]) {
		return new Path(join(this.dir, ...pathParts.map(preserveDirectory)))
	}

	/** get relative path string from this way to another. */
	to(p: Path) {
		const target = p.toString()
		const path = relative(this.dir, target)

		if (isAbsolute(path))
			throw new Error("cannot produce relative path")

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

