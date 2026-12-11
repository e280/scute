
import {Logger} from "@e280/sten"

export type Params = {
	watch: boolean
	in: string[]
	out: string
	copy: string[]
	bundle: boolean
	html: boolean
	exe: boolean
	debounce: number
	exclude: string[]
	splitting: boolean
	sourcemap: boolean
	minify: boolean
	verbose: boolean
	logger: Logger
	"also-watch": string[]
	e280: boolean
}

export type Step = (params: Params) => Promise<void>

export const step = (fn: Step) => fn

export type FilePath = {
	relative: string
	directory: string
	absolute: string
	partial: string
}

