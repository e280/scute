
import {expect, suite, test} from "@e280/science"
import {Way} from "./way.js"

export default suite({
	".path": test(async() => {
		const way = new Way("x/")
		expect(way.path).is("x/")
		expect(way.toString()).is("x/")
	}),

	".toString": test(async() => {
		const way = new Way("x/")
		expect(way.path).is("x/")
		expect(way.toString()).is("x/")
	}),

	".at": test(async() => {
		const way = new Way("x/")
		expect(way.at("banner.webp").path).is("x/banner.webp")
		expect(way.at("images/").at("banner.webp").path).is("x/images/banner.webp")
		expect(way.at("images/").at("../banner.webp").path).is("x/banner.webp")
	}),

	"invoke": test(async() => {
		const way = new Way("x/")
		expect(way("banner.webp").path).is("x/banner.webp")
	}),

	".dir": test(async() => {
		const way = new Way("x/")
		expect(way("images/banner.webp").dir).is("x/images/")
	}),

	".to": test(async() => {
		const way = new Way("x/")
		expect(way.to(way("images/banner.webp"))).is("images/banner.webp")
	}),

	".from": test(async() => {
		const way = new Way("x/")
		expect(way("images/banner.webp").from(way)).is("images/banner.webp")
	}),

	".url": test(async() => {
		const root = new Way("x/")
		expect(root.url("blog/index.html")).is("blog/")
		expect(root("blog/images/banner.webp").url("../index.html")).is("../")
	}),

	".hashUrl": test(async() => {
		const cwd = new Way("./")
		const path = await cwd.hashUrl("LICENSE")
		expect(path).is("LICENSE?v=efbd7431be9c")
	}),

	"navigations": {
		"file-relative navigation": test(async() => {
			const way = new Way("x/demo/index.html")
			expect(way("style.css").path).is("x/demo/style.css")
			expect(way("../style.css").path).is("x/style.css")
			expect(way.to(way("style.css"))).is("style.css")
		}),

		"directory-relative navigation": test(async() => {
			const way = new Way("x/demo/")
			expect(way("style.css").path).is("x/demo/style.css")
			expect(way.dir).is("x/demo/")
		}),

		"directory roundtrip": test(async() => {
			const root = new Way("x/")
			const images = root("images/")
			expect(root.to(images)).is("images/")
			expect(images.from(root)).is("images/")
			expect(root(root.to(images)).path).is(images.path)
		}),

		"same directory roundtrip": test(async() => {
			const root = new Way("x/")
			expect(root.to(root)).is("./")
			expect(root(root.to(root)).path).is(root.path)
		}),
	},
})

