"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { Invoice } from "../invoices-data";
import type { InvoiceDetails } from "./invoice-details-data";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function InvoiceDetailsCard({ invoice, details }: { invoice: Invoice; details: InvoiceDetails }) {
	const [dueDate, setDueDate] = useState(invoice.dueDate);

	return (
		<Card>
			<CardHeader><CardTitle>Invoice Details</CardTitle></CardHeader>
			<CardContent>
				<dl className="divide-y">
					<div className="flex justify-between gap-4 py-2"><dt>Client</dt><dd className="text-right">{invoice.client}</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Project</dt><dd className="text-right">{details.project}</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Issue Date</dt><dd className="text-right">{details.issueDate}</dd></div>
					<div className="flex justify-between gap-4 py-2">
						<dt>Due Date</dt>
						<dd className="text-right">
							<Popover>
								<PopoverTrigger render={<Button type="button" variant="ghost" className="h-auto p-0 font-normal" aria-label={`Due date for ${invoice.number}: ${dueDate ? format(parseISO(dueDate), "MMM d, yyyy") : "Add date"}`} />}>
									{dueDate ? format(parseISO(dueDate), "MMM d, yyyy") : "Add date"}
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0" align="start">
									<Calendar
										mode="single"
										required
										selected={dueDate ? parseISO(dueDate) : undefined}
										defaultMonth={dueDate ? parseISO(dueDate) : undefined}
										onSelect={(date) => setDueDate(format(date, "yyyy-MM-dd"))}
									/>
								</PopoverContent>
							</Popover>
						</dd>
					</div>
					<div className="flex justify-between gap-4 py-2"><dt>Total Amount</dt><dd className="font-medium">{currency.format(invoice.amount)}</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Amount Paid</dt><dd className="font-medium">{currency.format(details.amountPaid)}</dd></div>
					<div className="flex justify-between gap-4 rounded-md bg-primary/10 p-2 font-semibold"><dt>Balance Due</dt><dd>{currency.format(invoice.amount - details.amountPaid)}</dd></div>
				</dl>
			</CardContent>
		</Card>
	);
}
