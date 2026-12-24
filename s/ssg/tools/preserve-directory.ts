
import {basename, sep} from "node:path"

export function preserveDirectory(path: string) {
	const name = basename(path)
	return (name === "." || name === "..") && !path.endsWith(sep)
		? path + sep
		: path
}

