import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";

export default function ReportsPage() {
	return (
		<AdminSectionPage
			title="Reports"
			description="View operational and business reports for the studio."
		>
			<AdminEmptyState
				title="Reports are not available yet"
				description="Reports will appear here after the relevant workflows and data sources are connected."
			/>
		</AdminSectionPage>
	);
}
