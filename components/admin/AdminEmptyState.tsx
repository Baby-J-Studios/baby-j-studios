export function AdminEmptyState({
	title,
	description,
}: {
	title: string;
	description: string;
}) {
	return (
		<div className="rounded-xl border border-dashed bg-card px-6 py-12 text-center">
			<h2 className="font-semibold">{title}</h2>
			<p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
				{description}
			</p>
		</div>
	);
}
