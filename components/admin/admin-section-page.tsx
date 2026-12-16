export function AdminSectionPage({
	title,
	description,
	children,
}: {
	title: string;
	description: string;
	children: React.ReactNode;
}) {
	return (
		<div className="mx-auto w-full max-w-6xl">
			<div className="mb-8">
				<p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
					Baby J Studios / Admin
				</p>
				<h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
				<p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
			</div>
			{children}
		</div>
	);
}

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
