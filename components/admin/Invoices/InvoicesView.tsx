"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InvoicesTable from "./InvoicesTable";
import InvoicesToolbar from "./InvoicesToolbar";
import { invoices as initialInvoices, type InvoiceStatus } from "./invoices-data";

const tabs = [
	{ value: "all", label: "All" },
	{ value: "draft", label: "Draft" },
	{ value: "pending", label: "Pending" },
	{ value: "paid", label: "Paid" },
	{ value: "recurring", label: "Recurring" },
];

export default function InvoicesView() {
	const [invoices, setInvoices] = useState(initialInvoices);
	const [activeTab, setActiveTab] = useState("all");
	const [search, setSearch] = useState("");
	const [client, setClient] = useState("all");
	const [status, setStatus] = useState("all");
	const normalizedSearch = search.trim().toLowerCase();
	const displayedInvoices = invoices.filter((invoice) =>
		(invoice.number.toLowerCase().includes(normalizedSearch) ||
			invoice.client.toLowerCase().includes(normalizedSearch) ||
			invoice.description.toLowerCase().includes(normalizedSearch)) &&
		(client === "all" || invoice.client === client) &&
		(status === "all" || invoice.status === status) &&
		(activeTab === "all" || (activeTab === "recurring" ? invoice.recurring : invoice.status.toLowerCase() === activeTab))
	);

	function onInvoiceStatusChange(number: string, nextStatus: InvoiceStatus) {
		setInvoices((current) => current.map((invoice) =>
			invoice.number === number ? { ...invoice, status: nextStatus } : invoice
		));
	}

	function onDueDateChange(number: string, dueDate: string) {
		setInvoices((current) => current.map((invoice) =>
			invoice.number === number ? { ...invoice, dueDate } : invoice
		));
	}

	return (
		<Tabs value={activeTab} onValueChange={setActiveTab} className="gap-4">
			<TabsList aria-label="Invoice sections" className="h-auto w-full justify-start gap-1 overflow-x-auto bg-transparent p-0">
				{tabs.map((tab) => (
					<TabsTrigger key={tab.value} value={tab.value} className="h-auto flex-none rounded-full bg-muted px-4 py-2 data-active:bg-primary/10 data-active:text-primary data-active:shadow-none">
						{tab.label} ({invoices.filter((invoice) =>
							tab.value === "all" || (tab.value === "recurring" ? invoice.recurring : invoice.status.toLowerCase() === tab.value)
						).length})
					</TabsTrigger>
				))}
			</TabsList>
			<InvoicesToolbar
				search={search}
				client={client}
				status={status}
				onSearchChange={setSearch}
				onClientChange={setClient}
				onStatusChange={setStatus}
			/>
			{tabs.map((tab) => (
				<TabsContent key={tab.value} value={tab.value}>
					<InvoicesTable invoices={displayedInvoices} onInvoiceStatusChange={onInvoiceStatusChange} onDueDateChange={onDueDateChange} />
				</TabsContent>
			))}
		</Tabs>
	);
}
