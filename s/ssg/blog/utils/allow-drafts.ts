
export function allowDrafts(drafts?: boolean) {
	return (post: {draft?: boolean}) => (
		drafts
			? true
			: !post.draft
	)
}

