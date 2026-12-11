
export function ensureTrailingSlash(path: string) {
	return path.endsWith("/")
		? path
		: path + "/"
}

