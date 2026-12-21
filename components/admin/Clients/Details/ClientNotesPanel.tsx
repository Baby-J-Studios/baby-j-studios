export default function ClientNotesPanel({ notes }: { notes: string[] }) {
	return (
		<section className="rounded-xl border bg-card p-4">
			<h2 className="font-semibold">Notes</h2>
			{notes.length > 0 ? (
				<ul className="mt-4 space-y-3">
					{notes.map((note) => (
						<li
							key={note}
							className="rounded-lg bg-muted/50 p-3 text-sm leading-relaxed"
						>
							{note}
						</li>
					))}
				</ul>
			) : (
				<p className="mt-3 text-sm text-muted-foreground">
					No notes have been added.
				</p>
			)}
		</section>
	);
}
