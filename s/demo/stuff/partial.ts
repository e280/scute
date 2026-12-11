
import {html} from "../../ssg/html-fn.js"
import {template} from "../../ssg/template.js"

export const partial = template(import.meta.url, async orb => html`
	<p>root <code>${orb.root}</code></p>
	<p>module <code>${orb.module}</code></p>
	<p>output <code>${orb.output}</code></p>
	<p>module partial.css <code>${orb.module("main.css")}</code></p>
	<p>url partial.css <code>${orb.url("partial.css")}</code></p>
	<p>module ../main.css <code>${orb.module("../main.css")}</code></p>
	<p>module url ../main.css <code>${orb.module.url("../main.css")}</code></p>
	<p>module hashUrl ../main.css <code>${orb.module.hashUrl("../main.css")}</code></p>
`)

