
import {expect, suite, test} from "@e280/science"
import {Path} from "./path.js"

export default suite({
	".path": test(async() => {
		const way = new Path("x/")
		expect(way.value).is("x/")
		expect(way.toString()).is("x/")
	}),

	".toString": test(async() => {
		const way = new Path("x/")
		expect(way.value).is("x/")
		expect(way.toString()).is("x/")
	}),

	".at": test(async() => {
		const way = new Path("x/")
		expect(way.at("banner.webp").value).is("x/banner.webp")
		expect(way.at("images/").at("banner.webp").value).is("x/images/banner.webp")
		expect(way.at("images/").at("../banner.webp").value).is("x/banner.webp")
	}),

	"invoke": test(async() => {
		const way = new Path("x/")
		expect(way("banner.webp").value).is("x/banner.webp")
	}),

	".dir": test(async() => {
		const way = new Path("x/")
		expect(way("images/banner.webp").dir).is("x/images/")
	}),

	".to": test(async() => {
		const way = new Path("x/")
		expect(way.to(way("images/banner.webp"))).is("images/banner.webp")
	}),

	".from": test(async() => {
		const way = new Path("x/")
		expect(way("images/banner.webp").from(way)).is("images/banner.webp")
	}),

	".url": test(async() => {
		const root = new Path("x/")
		expect(root.url("blog/index.html")).is("blog/")
		expect(root("blog/images/banner.webp").url("../index.html")).is("../")
	}),

	".hashUrl": test(async() => {
		const cwd = new Path("./")
		const path = await cwd.hashUrl("LICENSE")
		expect(path).is("LICENSE?v=efbd7431be9c")
	}),

	"navigations": {
		"file-relative navigation": test(async() => {
			const way = new Path("x/demo/index.html")
			expect(way("style.css").value).is("x/demo/style.css")
			expect(way("../style.css").value).is("x/style.css")
			expect(way.to(way("style.css"))).is("style.css")
		}),

		"directory-relative navigation": test(async() => {
			const way = new Path("x/demo/")
			expect(way("style.css").value).is("x/demo/style.css")
			expect(way.dir).is("x/demo/")
		}),

		"directory roundtrip": test(async() => {
			const root = new Path("x/")
			const images = root("images/")
			expect(root.to(images)).is("images/")
			expect(images.from(root)).is("images/")
			expect(root(root.to(images)).value).is(images.value)
		}),

		"same directory roundtrip": test(async() => {
			const root = new Path("x/")
			expect(root.to(root)).is("./")
			expect(root(root.to(root)).value).is(root.value)
		}),
	},
})

