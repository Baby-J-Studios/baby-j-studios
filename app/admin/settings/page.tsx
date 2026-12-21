import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";

export default function AdminSettingsPage() {
	return (
		<AdminSectionPage
			title="Settings"
			description="Configure preferences for the studio admin workspace."
		>
			<AdminEmptyState
				title="Workspace settings are not configured"
				description="Settings will be available here when admin preferences are defined."
			/>
		</AdminSectionPage>
	);
}
