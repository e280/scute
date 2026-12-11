
import {globby} from "globby"
import {resolve, relative} from "node:path"
import {join as posixJoin} from "node:path/posix"
import {FilePath} from "../types.js"
import {posixly} from "../../ssg/tools/posixly.js"

export async function findPaths(
		directories: string[],
		patterns: string[],
		excludes: string[],
	): Promise<FilePath[]> {

	return (await Promise.all(
		directories.map(async directory => {
			const fullpatterns = patterns.map(p => `${posixly(directory)}/${p}`)
			const ignore = excludes.map(exclude => posixJoin(posixly(directory), exclude))
			const fullPaths = await globby(fullpatterns, {ignore})
			return fullPaths.map(relpath => ({
				relative: relpath,
				directory,
				absolute: resolve(relpath),
				partial: relative(directory, relpath),
			}))
		})
	)).flat()
}

