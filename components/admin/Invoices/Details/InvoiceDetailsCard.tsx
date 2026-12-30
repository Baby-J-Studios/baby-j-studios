import { format, parseISO } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Invoice } from "../invoices-data";
import type { InvoiceDetails } from "./invoice-details-data";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function InvoiceDetailsCard({ invoice, details }: { invoice: Invoice; details: InvoiceDetails }) {
	return (
		<Card>
			<CardHeader><CardTitle>Invoice Details</CardTitle></CardHeader>
			<CardContent>
				<dl className="divide-y">
					<div className="flex justify-between gap-4 py-2"><dt>Client</dt><dd className="text-right">{invoice.client}</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Project</dt><dd className="text-right">{details.project}</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Issue Date</dt><dd className="text-right">{details.issueDate}</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Due Date</dt><dd className="text-right">{invoice.dueDate ? format(parseISO(invoice.dueDate), "MMM d, yyyy") : "—"}</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Total Amount</dt><dd className="font-medium">{currency.format(invoice.amount)}</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Amount Paid</dt><dd className="font-medium">{currency.format(details.amountPaid)}</dd></div>
					<div className="flex justify-between gap-4 rounded-md bg-primary/10 p-2 font-semibold"><dt>Balance Due</dt><dd>{currency.format(invoice.amount - details.amountPaid)}</dd></div>
				</dl>
			</CardContent>
		</Card>
	);
}
