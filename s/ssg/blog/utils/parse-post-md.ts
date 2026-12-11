
import * as toml from "smol-toml"
import {micromark} from "micromark"
import {PostMeta} from "../types.js"

export function parsePostMd(text: string) {
	const match = text.match(/^\+\+\+\r?\n((?:[^\n]*\n)*?)\+\+\+(?:\r?\n|$)([\s\S]*)$/)

	if (!match)
		throw new Error("invalid toml frontmatter")

	const [, tomlSource, markdownSource] = match
	const meta = toml.parse(tomlSource) as PostMeta
	const content = micromark(markdownSource, {allowDangerousHtml: true})
	return {meta, content}
}

