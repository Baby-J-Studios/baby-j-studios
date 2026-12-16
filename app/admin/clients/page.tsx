import {
	AdminEmptyState,
	AdminSectionPage,
} from "@/components/admin/admin-section-page";

export default function ClientsPage() {
	return (
		<AdminSectionPage
			title="Clients"
			description="Keep client relationships and account details organized."
		>
			<AdminEmptyState
				title="No clients to show"
				description="Client records will appear here after a data source is connected."
			/>
		</AdminSectionPage>
	);
}
