import Link from "next/link";
import { AdminSectionPage } from "@/components/admin/admin-section-page";

export default async function ClientDetailsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;

	return (
		<AdminSectionPage
			title="Client details"
			description="Review an individual client record."
		>
			<div className="rounded-xl border bg-card p-6">
				<p className="text-sm text-muted-foreground">Client ID</p>
				<p className="mt-1 break-all font-mono text-sm">{id}</p>
				<p className="mt-4 text-sm text-muted-foreground">
					Client details will be available when this workspace is connected to a
					data source.
				</p>
				<Link
					href="/admin/clients"
					className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
				>
					Back to clients
				</Link>
			</div>
		</AdminSectionPage>
	);
}
