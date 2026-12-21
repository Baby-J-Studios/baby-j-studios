"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { initialClients } from "./clients-data";
import ClientDetailHeader from "./Details/ClientDetailHeader";
import ClientDetailTabs, { type ClientTab } from "./Details/ClientDetailTabs";

export default function ClientDetailsView({
	clientId,
}: {
	clientId: string;
}) {
	const [activeTab, setActiveTab] = useState<ClientTab>("Overview");
	const client = initialClients.find((item) => item.id.toString() === clientId);

	function handleTabChange(tab: ClientTab) {
		setActiveTab(tab);
	}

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
		<div className="mx-auto w-full max-w-6xl">
			<ClientDetailHeader
				name={client.name}
				status={client.status}
				clientSince={client.clientSince}
				website={client.website}
				onTabChange={handleTabChange}
			/>
			<ClientDetailTabs
				activeTab={activeTab}
				onTabChange={handleTabChange}
				service={client.service}
				contactName={client.contactName}
				email={client.email}
				location={client.location}
				clientSince={client.clientSince}
				projects={client.projects}
				notes={client.notes}
				invoices={client.invoices}
				contacts={client.contacts}
				totalValue={client.totalValue}
				outstandingBalance={client.outstandingBalance}
				lastActivity={client.lastActivity}
				nextActionDescription={client.nextAction?.description}
				nextActionDueDate={client.nextAction?.dueDate}
			/>
		</div>
	);
}
