
import {html} from "../ssg/html-fn.js"
import {partial} from "./stuff/partial.js"
import {template} from "../ssg/template.js"
import {packageVersion} from "../ssg/way/io.js"

export default template(import.meta.url, async orb => html`
	<html>
		<head>
			<script type=module src="${orb.hashUrl("main.bundle.min.js")}"></script>
			<link rel=stylesheet href="${orb.hashUrl("main.css")}"/>
		</head>
		<body>
			<h1>scute demo v${packageVersion()}</h1>

			<h2>path tests</h2>
			<div>
				<p>
					<strong>url main.bundle.js</strong>
					<code>${orb.url("main.bundle.js")}</code>
				</p>

				<p>
					<strong>rootUrl main.bundle.js</strong>
					<code>${orb.rootUrl("main.bundle.js")}</code>
				</p>

				<p>
					<strong>hashUrl main.bundle.js</strong>
					<code>${orb.hashUrl("main.bundle.js")}</code>
				</p>

				<p>
					<strong>url stuff/partial.js</strong>
					<code>${orb.url("stuff/partial.js")}</code>
				</p>
			</div>

			<h2>partial test</h2>
			<div class=partial>
				${orb.place(partial)}
			</div>

			<h2>inject test</h2>
			<code>
				${orb.inject("main.css")}
			</code>
		</body>
	</html>
`)

