
import {html} from "../../ssg/html-fn.js"
import {template} from "../../ssg/template.js"

export const partial = template(import.meta.url, async orb => html`
	<p>root <code>${orb.root}</code></p>
	<p>module <code>${orb.module}</code></p>
	<p>output <code>${orb.output}</code></p>
	<p>../main.css output <code>${orb.output("../main.css")}</code></p>
	<p>../main.css hashUrl <code>${orb.hashUrl("../main.css")}</code></p>
`)

