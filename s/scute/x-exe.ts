#!/usr/bin/env node

import {resolve} from "node:path/posix"
import {pathToFileURL} from "node:url"
import {ExeReadyFn} from "../ssg/types.js"

const [_a, _b, root, inpath] = process.argv

const modpath = pathToFileURL(resolve(inpath)).href
const mod = await import(modpath)
const exe = mod.default as ExeReadyFn
if (!exe)
	throw new Error(`exe default export is missing "${inpath}"`)

await exe({
	root,
	output: inpath,
})

