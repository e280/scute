
import {$, ProcessOutput} from "zx"
import {ExecutionError} from "@benev/argv"

const $fwd = $({stdio: "inherit"})

export async function zx(strings: TemplateStringsArray, ...args: any[]) {
	try {
		return await $fwd(strings, ...args)
	}
	catch (error) {
		throw new ExecutionError(
			error instanceof ProcessOutput
				? error.message
				: String(error)
		)
	}
}

