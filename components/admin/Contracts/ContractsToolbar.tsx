import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { contracts, contractStatuses } from "./contracts-data";

export default function ContractsToolbar({
	search,
	status,
	client,
	onSearchChange,
	onStatusChange,
	onClientChange,
}: {
	search: string;
	status: string;
	client: string;
	onSearchChange: (value: string) => void;
	onStatusChange: (value: string) => void;
	onClientChange: (value: string) => void;
}) {
	const clients = Array.from(new Set(contracts.map((contract) => contract.client)));

	return (
		<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
			<div className="relative w-full sm:max-w-sm">
				<Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
				<Input type="search" aria-label="Search contracts" placeholder="Search contracts..." className="bg-card pl-8" value={search} onChange={(event) => onSearchChange(event.target.value)} />
			</div>
			<div className="flex flex-wrap gap-2">
				<NativeSelect aria-label="Filter contracts by status" value={status} onChange={(event) => onStatusChange(event.target.value)}>
					<NativeSelectOption value="all">Status: All</NativeSelectOption>
					{contractStatuses.map((status) => (
						<NativeSelectOption key={status} value={status}>{status}</NativeSelectOption>
					))}
				</NativeSelect>
				<NativeSelect aria-label="Filter contracts by client" value={client} onChange={(event) => onClientChange(event.target.value)}>
					<NativeSelectOption value="all">Client: All</NativeSelectOption>
					{clients.map((clientName) => (
						<NativeSelectOption key={clientName} value={clientName}>{clientName}</NativeSelectOption>
					))}
				</NativeSelect>
			</div>
		</div>
	);
}
