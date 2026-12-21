import Link from "next/link";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { initialClients } from "./clients-data";
import ClientDetailHeader from "./Details/ClientDetailHeader";
import ClientDetailTabContent from "./Details/ClientDetailTabContent";
import ClientDetailTabs from "./Details/ClientDetailTabs";

export default function ClientDetailsView({
	clientId,
}: {
	clientId: string;
}) {
	const client = initialClients.find((item) => item.id.toString() === clientId);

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
			<ClientDetailHeader client={client} />
			<ClientDetailTabs
				activeTab="Overview"
				projectCount={client.projects.length}
				noteCount={client.notes.length}
			/>
			<ClientDetailTabContent activeTab="Overview" client={client} />
		</div>
	);
}
