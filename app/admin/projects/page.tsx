import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";

export default function AdminProjectsPage() {
	return (
		<AdminSectionPage
			title="Projects"
			description="Track active work, milestones, and project delivery."
		>
			<AdminEmptyState
				title="No projects to show"
				description="Project records will appear here after a data source is connected."
			/>
		</AdminSectionPage>
	);
}
