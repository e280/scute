
import {dirname} from "node:path/posix"
import {isObject, isString} from "@e280/stz"
import {mkdir, readFile, writeFile, readdir} from "node:fs/promises"
import {Path} from "./path.js"
import {Html} from "../html.js"
import {isHtml} from "../tools/is-html.js"
import {detectChange} from "../tools/hash.js"

export async function read(path: string | Path) {
	return readFile(path.toString(), "utf-8")
}

export async function write(path: string | Path, data: string | Html | Uint8Array) {
	path = path.toString()
	await mkdir(dirname(path), {recursive: true})

	const payload = isHtml(data)
		? await data.render()
		: data

	if (await detectChange(path, payload)) {
		await writeFile(path, payload, "utf-8")
		return true
	}

	return false
}

export async function readJson(path: string | Path) {
	return JSON.parse(await read(path))
}

export async function writeJson(path: string | Path, json: any) {
	await write(path, JSON.stringify(json))
}

export async function list(path: string | Path) {
	path = path.toString()
	const files: string[] = []
	const dirs: string[] = []

	for (const ent of await readdir(path, {withFileTypes: true})) {
		if (ent.isFile())
			files.push(ent.name)
		else if (ent.isDirectory())
			dirs.push(ent.name)
	}

	return {files, dirs}
}

export async function packageVersion(path: string | Path = "package.json") {
	const pkg = await readJson(path)
	if (isObject(pkg) && isString(pkg.version))
		return pkg.version as string
	else
		throw new Error(`invalid package version from "${path.toString()}"`)
}

