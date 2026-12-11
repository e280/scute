
import {createHash} from "node:crypto"
import {readFile} from "node:fs/promises"
import {normalize} from "node:path/posix"
import {posixly} from "./posixly.js"

export function urlify(path: string) {
	path = normalize(path)
	path = path.replace(/(^|\/)index\.html$/, "$1")
	path = path.split("/").map(encodeURIComponent).join("/")

	if (!path || path === ".")
		path = "./"

	return posixly(path)
}

export function rootify(path: string) {
	path = normalize(path)

	if (path === ".." || path.startsWith("../"))
		throw new Error("url escapes root")

	return normalize("/" + path)
}

export async function hashVersion(path: string) {
	const bytes = await readFile(path)
	return createHash("sha256")
		.update(bytes)
		.digest("hex")
		.slice(0, 12)
}

