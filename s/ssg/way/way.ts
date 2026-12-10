
import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"
import {dirname, join, relative, sep} from "node:path/posix"

export interface Way {
	(...parts: string[]): Way
}

export class Way {
	readonly path: string

	constructor(...parts: string[]) {
		this.path = join(...parts)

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

	at(...parts: string[]) {
		return new Way(this.dir, ...parts)
	}

	to(p: Way) {
		const target = p.toString()
		const path = relative(this.dir, target)
		return target.endsWith(sep)
			? (path || ".") + sep
			: path
	}

	from(p: Way) {
		return new Way(p.toString()).to(this)
	}

	url(p: string | Way, {rooted = false} = {}) {
		const target = typeof p === "string" ? this.at(p) : p
		let path = this.to(target)

		if (rooted && (path === ".." || path.startsWith("../")))
			throw new Error("url escapes root")

		path = path.replace(/(^|\/)index\.html$/, "$1")
		path = path.split("/").map(encodeURIComponent).join("/")

		return rooted
			? "/" + (path === "./" ? "" : path)
			: path || "./"
	}

	async hashurl(p: string | Way, {rooted = false} = {}) {
		const target = typeof p === "string" ? this.at(p) : p
		const bytes = await readFile(target.path)
		const hash = createHash("sha256")
			.update(bytes)
			.digest("hex")
			.slice(0, 12)
		return `${this.url(target, {rooted})}?v=${hash}`
	}
}

