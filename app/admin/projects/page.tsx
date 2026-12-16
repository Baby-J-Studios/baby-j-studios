import { AdminEmptyState, AdminSectionPage } from "@/components/admin/admin-section-page";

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
