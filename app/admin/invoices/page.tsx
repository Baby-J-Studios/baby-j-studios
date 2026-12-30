import InvoicesView from "@/components/admin/Invoices/InvoicesView";
import NewInvoiceDialog from "@/components/admin/Invoices/NewInvoiceDialog";

export default function InvoicesPage() {
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold">Invoices</h1>
					<p className="text-muted-foreground">Create, send, and track payments, deposits, and recurring maintenance.</p>
				</div>
				<NewInvoiceDialog />
			</div>
			<InvoicesView />
		</div>
	);
}
