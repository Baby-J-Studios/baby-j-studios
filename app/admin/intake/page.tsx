import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";

export default function IntakePage() {
	return (
		<AdminSectionPage
			title=" Client Intake"
			description="Collect the details needed to understand and qualify new project inquiries."
		>
			
			
			
			
			
			<AdminEmptyState
				title="Intake is not connected yet"
				description="New intake submissions will appear here after an intake form and data source are configured."
			/>
		</AdminSectionPage>
	);
}
