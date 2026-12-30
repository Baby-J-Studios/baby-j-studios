"use client";

import type { MouseEvent } from "react";
import { format, parseISO } from "date-fns";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DocumentActions from "@/components/admin/DocumentActions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { invoiceStatuses, type Invoice, type InvoiceStatus } from "./invoices-data";

const statusStyles: Record<InvoiceStatus, string> = {
	Draft: "bg-slate-100 text-slate-700",
	Pending: "bg-amber-100 text-amber-800",
	Paid: "bg-emerald-100 text-emerald-700",
};

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function InvoicesTable({
	invoices,
	onInvoiceStatusChange,
	onDueDateChange,
}: {
	invoices: Invoice[];
	onInvoiceStatusChange: (number: string, status: InvoiceStatus) => void;
	onDueDateChange: (number: string, dueDate: string) => void;
}) {
	const router = useRouter();

	function onRowClick(event: MouseEvent<HTMLTableRowElement>, invoice: Invoice) {
		if (!(event.target instanceof Element) || !event.currentTarget.contains(event.target) ||
			event.target.closest("a, button, input, select, textarea, [role='menuitem']")) return;
		router.push(`/admin/invoices/${encodeURIComponent(invoice.number)}`);
	}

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
						<TableHead>Actions</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{invoices.length === 0 && (
						<TableRow><TableCell colSpan={7} className="text-center text-muted-foreground"><span role="status">No invoices found.</span></TableCell></TableRow>
					)}
					{invoices.map((invoice) => (
						<TableRow key={invoice.number} className="cursor-pointer" onClick={(event) => onRowClick(event, invoice)}>
							<TableCell className="font-medium">
								<Link href={`/admin/invoices/${encodeURIComponent(invoice.number)}`} className="underline-offset-4 hover:underline">{invoice.number}</Link>
							</TableCell>
							<TableCell>{invoice.client}</TableCell>
							<TableCell>{invoice.description}</TableCell>
							<TableCell>{currency.format(invoice.amount)}</TableCell>
							<TableCell>
								<Popover>
									<PopoverTrigger render={<Button type="button" variant="ghost" className="h-auto p-0 font-normal" aria-label={`Due date for ${invoice.number}: ${invoice.dueDate ? format(parseISO(invoice.dueDate), "MMM d, yyyy") : "Add date"}`} />}>
										{invoice.dueDate ? format(parseISO(invoice.dueDate), "MMM d, yyyy") : "Add date"}
									</PopoverTrigger>
									<PopoverContent className="w-auto p-0" align="start">
										<Calendar
											mode="single"
											required
											selected={invoice.dueDate ? parseISO(invoice.dueDate) : undefined}
											defaultMonth={invoice.dueDate ? parseISO(invoice.dueDate) : undefined}
											onSelect={(date) => onDueDateChange(invoice.number, format(date, "yyyy-MM-dd"))}
										/>
									</PopoverContent>
								</Popover>
							</TableCell>
							<TableCell>
								<DropdownMenu>
									<DropdownMenuTrigger render={<Button type="button" variant="ghost" className="h-auto p-0" aria-label={`Status for ${invoice.number}: ${invoice.status}`} />}>
										<Badge className={statusStyles[invoice.status]}>{invoice.status}</Badge>
									</DropdownMenuTrigger>
									<DropdownMenuContent>
										{invoiceStatuses.map((status) => (
											<DropdownMenuItem key={status} onClick={() => onInvoiceStatusChange(invoice.number, status)}>{status}</DropdownMenuItem>
										))}
									</DropdownMenuContent>
								</DropdownMenu>
							</TableCell>
							<TableCell><DocumentActions id={invoice.number} /></TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
