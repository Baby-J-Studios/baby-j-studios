import { Badge } from "@/components/ui/badge";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { invoices, type InvoiceStatus } from "./invoices-data";

const statusStyles: Record<InvoiceStatus, string> = {
	Draft: "bg-slate-100 text-slate-700",
	Pending: "bg-amber-100 text-amber-800",
	Paid: "bg-emerald-100 text-emerald-700",
};

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function InvoicesTable() {
	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm">
			<Table aria-label="Invoices">
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead>Invoice #</TableHead>
						<TableHead>Client</TableHead>
						<TableHead>Description</TableHead>
						<TableHead>Amount</TableHead>
						<TableHead>Due Date</TableHead>
						<TableHead>Status</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{invoices.map((invoice) => (
						<TableRow key={invoice.number}>
							<TableCell className="font-medium">{invoice.number}</TableCell>
							<TableCell>{invoice.client}</TableCell>
							<TableCell>{invoice.description}</TableCell>
							<TableCell>{currency.format(invoice.amount)}</TableCell>
							<TableCell>{invoice.dueDate}</TableCell>
							<TableCell><Badge className={statusStyles[invoice.status]}>{invoice.status}</Badge></TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
