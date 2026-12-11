
import {normalize} from "node:path"
import {expect, suite, test} from "@e280/science"
import {Path} from "./path.js"

export function expectPath(actual: string | Path, expected: string) {
	return expect(actual.toString()).is(normalize(expected))
}

export default suite({
	".value": test(async() => {
		const way = new Path("x/")
		expectPath(way.value, "x/")
	}),

	".toString": test(async() => {
		const way = new Path("x/")
		expectPath(way.toString(), "x/")
	}),

	".at": test(async() => {
		const way = new Path("x/")
		expectPath(way.at("banner.webp"), "x/banner.webp")
		expectPath(way.at("images/").at("banner.webp"), "x/images/banner.webp")
		expectPath(way.at("images/").at("../banner.webp"), "x/banner.webp")
	}),

	"invoke": test(async() => {
		const way = new Path("x/")
		expectPath(way("banner.webp"), "x/banner.webp")
	}),

	".dir": test(async() => {
		const way = new Path("x/")
		expectPath(way("images/banner.webp").dir, "x/images/")
	}),

	".to": test(async() => {
		const way = new Path("x/")
		expectPath(way.to(way("images/banner.webp")), "images/banner.webp")
	}),

	".from": test(async() => {
		const way = new Path("x/")
		expectPath(way("images/banner.webp").from(way), "images/banner.webp")
	}),

	".url": test(async() => {
		const root = new Path("x/")
		expect(root.url("blog/index.html")).is("blog/")
		expect(root("blog/images/banner.webp").url("../index.html")).is("../")
	}),

	".hashUrl": test(async() => {
		const cwd = new Path("./")
		const url = await cwd.hashUrl("LICENSE")
		expect(url).is("LICENSE?v=efbd7431be9c")
	}),

	"navigations": {
		"file-relative navigation": test(async() => {
			const way = new Path("x/demo/index.html")
			expectPath(way("style.css"), "x/demo/style.css")
			expectPath(way("../style.css"), "x/style.css")
			expectPath(way.to(way("style.css")), "style.css")
		}),

		"directory-relative navigation": test(async() => {
			const way = new Path("x/demo/")
			expectPath(way("style.css"), "x/demo/style.css")
			expectPath(way.dir, "x/demo/")
		}),

		"directory roundtrip": test(async() => {
			const root = new Path("x/")
			const images = root("images/")
			expectPath(root.to(images), "images/")
			expectPath(images.from(root), "images/")
			expect(root(root.to(images)).value).is(images.value)
		}),

		"same directory roundtrip": test(async() => {
			const root = new Path("x/")
			expectPath(root.to(root), "./")
			expect(root(root.to(root)).value).is(root.value)
		}),
	},
})

