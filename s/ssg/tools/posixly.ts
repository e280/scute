
import {sep} from "node:path"

export function posixly(path: string) {
	return path.split(sep).join("/")
}

