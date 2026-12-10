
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
})

