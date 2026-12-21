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
				<h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
				<p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
			</div>
			{children}
		</div>
	);
}
