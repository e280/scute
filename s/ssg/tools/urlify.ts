
import {normalize} from "node:path/posix"
import {posixly} from "./posixly.js"

export function urlify(path: string) {
	path = posixly(path)
	path = normalize(path)
	path = path.replace(/(^|\/)index\.html$/, "$1")
	path = path.split("/").map(encodeURIComponent).join("/")

	if (!path || path === ".")
		path = "./"

	return path
}

export function rootify(path: string) {
	path = normalize(path)

	if (path === ".." || path.startsWith("../"))
		throw new Error("url escapes root")

	return normalize("/" + path)
}

