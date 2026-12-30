import { CreditCard, Download, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { InvoiceStatus } from "../invoices-data";
import type { InvoiceDetails } from "./invoice-details-data";

const statusStyles: Record<InvoiceStatus, string> = {
	Draft: "bg-slate-100 text-slate-700",
	Pending: "bg-amber-100 text-amber-800",
	Paid: "bg-emerald-100 text-emerald-700",
};

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function PaymentScheduleCard({ payments }: { payments: InvoiceDetails["payments"] }) {
	return (
		<Card className="lg:col-span-2">
			<CardHeader><CardTitle>Payment Schedule</CardTitle></CardHeader>
			<CardContent className="flex flex-1 flex-col justify-between gap-5">
				<div className="overflow-hidden rounded-xl border">
					<Table aria-label="Payment schedule">
						<TableHeader>
							<TableRow className="bg-muted/40">
								<TableHead>Description</TableHead>
								<TableHead>Amount</TableHead>
								<TableHead>Status</TableHead>
								<TableHead>Due Date</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{payments.map((payment) => (
								<TableRow key={payment.description}>
									<TableCell>{payment.description}</TableCell>
									<TableCell>{currency.format(payment.amount)}</TableCell>
									<TableCell><Badge className={statusStyles[payment.status]}>{payment.status}</Badge></TableCell>
									<TableCell>{payment.dueDate}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="flex flex-wrap gap-2">
					<Button type="button" aria-disabled="true"><CreditCard aria-hidden="true" />Record Payment</Button>
					<Button type="button" variant="outline" aria-disabled="true"><Mail aria-hidden="true" />Send Reminder</Button>
					<Button type="button" variant="outline" aria-disabled="true"><Download aria-hidden="true" />Download PDF</Button>
				</div>
			</CardContent>
		</Card>
	);
}
