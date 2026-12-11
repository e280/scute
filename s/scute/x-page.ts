#!/usr/bin/env node

import {resolve} from "node:path"
import {pathToFileURL} from "node:url"

import {write} from "../ssg/path/io.js"
import {TemplateFn} from "../ssg/types.js"
import {untab} from "../ssg/tools/untab.js"
import {detectChange} from "../ssg/tools/hash.js"
import {ensureTrailingSlash} from "./utils/ensure-trailing-slash.js"

const [_a, _b, root, inpath, outpath] = process.argv

const modpath = pathToFileURL(resolve(inpath)).href
const mod = await import(modpath)
const pageSetup = mod.default as TemplateFn
if (!pageSetup)
	throw new Error(`html page template's default export is missing "${inpath}"`)

const template = await pageSetup({
	root: ensureTrailingSlash(root),
	output: outpath,
})
const result = await template.render()
const final = untab(result).trim() + "\n"

if (await detectChange(outpath, final))
	await write(outpath, final)

