import Link from "next/link";
import {
	AdminEmptyState,
	AdminSectionPage,
} from "@/components/admin/admin-section-page";

export default function LeadsPage() {
	return (
		<AdminSectionPage
			title="Leads"
			description="Review and follow up on prospective client inquiries."
		>
			<div className="mb-5 flex justify-end">
				<Link
					href="/admin/intake"
					className="rounded-md border bg-card px-4 py-2 text-sm font-medium hover:bg-accent"
				>
					Open intake
				</Link>
			</div>
			<AdminEmptyState
				title="No leads to show"
				description="Lead records will appear here after an intake workflow or data source is connected."
			/>
		</AdminSectionPage>
	);
}
