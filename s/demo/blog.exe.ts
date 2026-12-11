
import {exe} from "../ssg/template.js"
import {write} from "../ssg/path/io.js"

export default exe(import.meta.url, async orb => {
	await write(orb.output("blog.txt"), "lol")
})

