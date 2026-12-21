import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";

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
