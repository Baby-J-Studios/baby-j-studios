import { Plus } from "lucide-react";
import InvoicesView from "@/components/admin/Invoices/InvoicesView";
import { Button } from "@/components/ui/button";

export default function InvoicesPage() {
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold">Invoices</h1>
					<p className="text-muted-foreground">Create, send, and track payments, deposits, and recurring maintenance.</p>
				</div>
				<Button type="button" aria-disabled="true"><Plus aria-hidden="true" />New Invoice</Button>
			</div>
			<InvoicesView />
		</div>
	);
}
