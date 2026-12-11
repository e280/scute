
import {throws} from "node:assert/strict"
import {expect, suite, test} from "@e280/science"

import {Orb} from "./orb.js"
import {hashVersion} from "./tools/hash.js"

const orb = new Orb(
	"x/",
	"x/snippets/header.js",
	"x/blog/index.html",
)

export default suite({
	"url": test(async() => {
		expect(orb.url("style.css")).is("../snippets/style.css")
		expect(orb.url("style.css", {rooted: true})).is("/snippets/style.css")
		expect(orb.url(orb.root("favicon.png"))).is("../favicon.png")
	}),

	"hashUrl": test(async() => {
		const target = orb.root("ssg/orb.js")
		const hash = await hashVersion(target.value)

		expect(await orb.hashUrl(target))
			.is(`../ssg/orb.js?v=${hash}`)

		expect(await orb.hashUrl(target, {rooted: true}))
			.is(`/ssg/orb.js?v=${hash}`)
	}),

	"root escape": test(async() => {
		throws(
			() => orb.url("../../outside.css", {rooted: true}),
			/url escapes root/,
		)
	}),
})

