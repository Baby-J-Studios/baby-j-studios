import type { Lead } from "../leads-data";

export default function LeadNotesPanel({ lead }: { lead: Lead }) {
	return (
		<section className="rounded-xl border bg-card p-4">
			<h2 className="font-semibold">Notes</h2>
			{lead.notes.length > 0 ? (
				<ul className="mt-4 space-y-3">
					{lead.notes.map((note) => (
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
