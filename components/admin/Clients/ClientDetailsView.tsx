"use client";

import Link from "next/link";
import { AdminSectionPage } from "@/components/admin/admin-section-page";
import ClientExpandedDetails from "./ClientExpandedDetails";
import ClientStatusBadge from "./ClientStatusBadge";
import { useClientData } from "./ClientDataProvider";

export default function ClientDetailsView({
	clientId,
}: {
	clientId: string;
}) {
	const { clients } = useClientData();
	const client = clients.find((item) => item.id.toString() === clientId);

	if (!client) {
		return (
			<AdminSectionPage
				title="Client not found"
				description="That client could not be found."
			>
				<Link
					href="/admin/clients"
					className="text-sm font-medium underline underline-offset-4"
				>
					Back to clients
				</Link>
			</AdminSectionPage>
		);
	}

	return (
		<AdminSectionPage
			title={client.name}
			description="Review client details, recent notes, and project history."
		>
			<div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
				<div>
					<p className="text-sm text-muted-foreground">Primary contact</p>
					<p className="mt-1 font-medium">{client.contactName}</p>
				</div>
				<div>
					<p className="text-sm text-muted-foreground">Total value</p>
					<p className="mt-1 font-medium">${client.totalValue.toLocaleString()}</p>
				</div>
				<div>
					<p className="text-sm text-muted-foreground">Client status</p>
					<div className="mt-1">
						<ClientStatusBadge status={client.status} />
					</div>
				</div>
			</div>
			<ClientExpandedDetails client={client} />
			<Link
				href="/admin/clients"
				className="mt-5 inline-block text-sm font-medium underline underline-offset-4"
			>
				Back to clients
			</Link>
		</AdminSectionPage>
	);
}
