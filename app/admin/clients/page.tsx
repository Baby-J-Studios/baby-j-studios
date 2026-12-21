import { AdminSectionPage } from "@/components/admin/admin-section-page";
import ClientsTable from "@/components/admin/Clients/ClientsTable";

export default function ClientsPage() {
	return (
		<AdminSectionPage
			title="Clients"
			description="Manage your client relationships, contact details, and project history."
		>
			<ClientsTable />
		</AdminSectionPage>
	);
}
