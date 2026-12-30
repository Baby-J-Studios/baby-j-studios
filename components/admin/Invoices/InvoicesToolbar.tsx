import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { invoices, invoiceStatuses } from "./invoices-data";

export default function InvoicesToolbar({
	search,
	client,
	status,
	onSearchChange,
	onClientChange,
	onStatusChange,
}: {
	search: string;
	client: string;
	status: string;
	onSearchChange: (value: string) => void;
	onClientChange: (value: string) => void;
	onStatusChange: (value: string) => void;
}) {
	const clients = Array.from(new Set(invoices.map((invoice) => invoice.client)));

	return (
		<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
			<div className="relative w-full sm:max-w-sm">
				<Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
				<Input type="search" aria-label="Search invoices" placeholder="Search invoices..." className="bg-card pl-8" value={search} onChange={(event) => onSearchChange(event.target.value)} />
			</div>
			<div className="flex flex-wrap gap-2">
				<NativeSelect aria-label="Filter invoices by client" value={client} onChange={(event) => onClientChange(event.target.value)}>
					<NativeSelectOption value="all">Client: All</NativeSelectOption>
					{clients.map((client) => (
						<NativeSelectOption key={client} value={client}>{client}</NativeSelectOption>
					))}
				</NativeSelect>
				<NativeSelect aria-label="Filter invoices by status" value={status} onChange={(event) => onStatusChange(event.target.value)}>
					<NativeSelectOption value="all">Status: All</NativeSelectOption>
					{invoiceStatuses.map((status) => (
						<NativeSelectOption key={status} value={status}>{status}</NativeSelectOption>
					))}
				</NativeSelect>
			</div>
		</div>
	);
}
