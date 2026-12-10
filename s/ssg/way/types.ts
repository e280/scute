
import {Way} from "./way.js"

export type Ways = {

	/** output directory, eg "x/" */
	root: Way

	/** source of template module, eg "x/demo/index.html.js" */
	module: Way

	/** intended output destination, eg "x/demo/index.html" */
	target: Way
}

