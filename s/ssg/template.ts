
import {fileURLToPath} from "node:url"
import {relative} from "node:path/posix"

import {Orb} from "./orb.js"
import {ExeReadyFn, ExeFn, RenderFn, TemplateFn} from "./types.js"

export function template(importMetaUrl: string, fn: RenderFn): TemplateFn {
	return ({root, output}) => {
		const module = relative(process.cwd(), fileURLToPath(importMetaUrl))
		const orb = new Orb(root, module, output)
		return fn(orb)
	}
}

export function exe(importMetaUrl: string, fn: ExeFn): ExeReadyFn {
	return ({root, output}) => {
		const module = relative(process.cwd(), fileURLToPath(importMetaUrl))
		const orb = new Orb(root, module, output)
		return fn(orb)
	}
}

