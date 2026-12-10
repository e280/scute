
import {isObject} from "@e280/stz"
import {Html} from "../html.js"
import {htmlSymbol} from "./html-symbol.js"

export function isHtml(x: any): x is Html {
	return isObject(x) && x[htmlSymbol] === true
}

