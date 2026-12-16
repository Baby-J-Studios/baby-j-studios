import { AdminEmptyState, AdminSectionPage } from "@/components/admin/admin-section-page";

export default function CommissionsPage() {
	return (
		<AdminSectionPage
			title="Commissions"
			description="Review commission agreements and related project work."
		>
			<AdminEmptyState
				title="No commissions to show"
				description="Commission records will appear here after a data source is connected."
			/>
		</AdminSectionPage>
	);
}
