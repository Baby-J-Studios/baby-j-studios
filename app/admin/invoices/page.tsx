import { AdminEmptyState, AdminSectionPage } from "@/components/admin/admin-section-page";

export default function InvoicesPage() {
	return (
		<AdminSectionPage
			title="Invoices"
			description="Keep track of billing, payment status, and invoice history."
		>
			<AdminEmptyState
				title="No invoices to show"
				description="Invoice records will appear here after a billing workflow or data source is connected."
			/>
		</AdminSectionPage>
	);
}
