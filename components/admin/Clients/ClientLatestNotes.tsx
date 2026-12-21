export default function ClientLatestNotes({
	latestNote,
}: {
	latestNote: string;
}) {
	return (
		<section className="rounded-lg border bg-card p-3">
			<h3 className="font-semibold">Latest Notes</h3>
			<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
				{latestNote}
			</p>
		</section>
	);
}
