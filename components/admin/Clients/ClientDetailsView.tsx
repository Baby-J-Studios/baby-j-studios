"use client";

import { useState } from "react";
import Link from "next/link";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { useClientData } from "./ClientDataProvider";
import ClientDetailHeader from "./Details/ClientDetailHeader";
import ClientDetailTabContent from "./Details/ClientDetailTabContent";
import ClientDetailTabs, {
	type ClientTab,
} from "./Details/ClientDetailTabs";

export default function ClientDetailsView({
	clientId,
}: {
	clientId: string;
}) {
	const { clients } = useClientData();
	const client = clients.find((item) => item.id.toString() === clientId);
	const [activeTab, setActiveTab] = useState<ClientTab>("Overview");

	function onTabChange(tab: ClientTab) {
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
			<ClientDetailHeader client={client} onTabChange={onTabChange} />
			<ClientDetailTabs
				activeTab={activeTab}
				projectCount={client.projects.length}
				noteCount={client.notes.length}
				onTabChange={onTabChange}
			/>
			<ClientDetailTabContent activeTab={activeTab} client={client} />
		</div>
	);
}
