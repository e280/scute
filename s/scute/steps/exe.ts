
import {fileURLToPath} from "node:url"
import {dirname, resolve} from "node:path"

import {step} from "../types.js"
import {zx} from "../utils/zx.js"
import {findPaths} from "../utils/find-paths.js"

export const exeStep = step(async params => {
	const {logger} = params
	const {colors} = logger

	const paths = await findPaths(
		[...params.in, params.out],
		["**/*.exe.js"],
		params.exclude,
	)

	const pages = paths.map(path => ({in: path.relative}))

	const ourPath = fileURLToPath(import.meta.url)
	const cliPath = resolve(dirname(ourPath), "../x-exe.js")

	await Promise.all(pages.map(async page => {
		await zx`node ${cliPath} ${params.out} ${page.in}`
		await logger.log(`${colors.magenta(`exec`)} ${page.in}`)
	}))
})

