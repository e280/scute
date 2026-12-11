
import {sep} from "node:path"
import {normalize} from "node:path/posix"

export function posixly(path: string) {
	return normalize(path.split(sep).join("/"))
}

