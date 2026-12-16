import { AdminEmptyState, AdminSectionPage } from "@/components/admin/admin-section-page";

export default function ProposalsPage() {
	return (
		<AdminSectionPage
			title="Proposals"
			description="Prepare and follow the proposals sent to prospective clients."
		>
			<AdminEmptyState
				title="No proposals to show"
				description="Proposal records will appear here after a data source is connected."
			/>
		</AdminSectionPage>
	);
}
