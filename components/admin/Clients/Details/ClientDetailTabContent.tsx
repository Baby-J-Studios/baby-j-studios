import type { ClientRecord } from "../clients-data";
import type { ClientTab } from "./ClientDetailTabs";
import ClientContactsPanel from "./ClientContactsPanel";
import ClientInvoicesPanel from "./ClientInvoicesPanel";
import ClientNotesPanel from "./ClientNotesPanel";
import ClientProjectsPanel from "./ClientProjectsPanel";
import ClientInformationCard from "./ClientInformationCard";
import ClientSummaryCard from "./ClientSummaryCard";

export default function ClientDetailTabContent({
	activeTab,
	client,
}: {
	activeTab: ClientTab;
	client: ClientRecord;
}) {
	return (
		<div
			id="client-tab-panel"
			role="tabpanel"
			aria-labelledby={`client-tab-${activeTab.toLowerCase()}`}
			className="mt-4"
		>
			{activeTab === "Overview" && (
				<div className="grid gap-4 lg:grid-cols-2">
					<ClientInformationCard client={client} />
					<ClientSummaryCard client={client} />
				</div>
			)}
			{activeTab === "Projects" && <ClientProjectsPanel client={client} />}
			{activeTab === "Notes" && <ClientNotesPanel client={client} />}
			{activeTab === "Invoices" && <ClientInvoicesPanel client={client} />}
			{activeTab === "Contacts" && <ClientContactsPanel client={client} />}
		</div>
	);
}
