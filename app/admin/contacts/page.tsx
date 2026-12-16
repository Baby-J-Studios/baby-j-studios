import { AdminEmptyState, AdminSectionPage } from "@/components/admin/admin-section-page";

export default function AdminContactsPage() {
	return (
		<AdminSectionPage
			title="Contacts"
			description="Manage people and communication details associated with the studio."
		>
			<AdminEmptyState
				title="No contacts to show"
				description="Contact records will appear here after a data source is connected."
			/>
		</AdminSectionPage>
	);
}
