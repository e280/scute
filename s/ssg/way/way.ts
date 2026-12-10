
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

	get dir() {
		return this.path.endsWith(sep)
			? this.path
			: dirname(this.path) + sep
	}

	at(...parts: string[]) {
		return new Way(this.dir, ...parts)
	}

	to(p: string | Way) {
		const target = p.toString()
		const path = relative(this.dir, target)
		return target.endsWith(sep)
			? (path || ".") + sep
			: path
	}

	from(p: string | Way) {
		return new Way(p.toString()).to(this)
	}

	toString() {
		return this.path
	}
}

