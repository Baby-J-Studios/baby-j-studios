import { ChevronDown, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Invoice, InvoiceStatus } from "../invoices-data";

const statusStyles: Record<InvoiceStatus, string> = {
	Draft: "bg-slate-100 text-slate-700",
	Pending: "bg-amber-100 text-amber-800",
	Paid: "bg-emerald-100 text-emerald-700",
};

export default function InvoiceDetailHeader({ invoice, project }: { invoice: Invoice; project: string }) {
	return (
		<div className="flex flex-wrap items-center justify-between gap-4">
			<div className="flex items-center gap-3">
				<div className="rounded-xl bg-primary/10 p-3 text-primary"><FileText className="size-8" aria-hidden="true" /></div>
				<div>
					<div className="flex flex-wrap items-center gap-2">
						<h1 className="text-2xl font-bold">{invoice.number} – {invoice.client}</h1>
						<Badge className={statusStyles[invoice.status]}>{invoice.status}</Badge>
					</div>
					<p className="text-sm text-muted-foreground">{project} · Total: {invoice.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}</p>
				</div>
			</div>
			<Button type="button" variant="outline" aria-disabled="true">Actions <ChevronDown aria-hidden="true" /></Button>
		</div>
	);
}
