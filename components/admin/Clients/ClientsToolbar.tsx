import type { ChangeEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import type { ClientStatus } from "./clients-data";

type ClientSortOption = "name" | "value" | "projects";

type ClientsToolbarProps = {
	search: string;
	status: ClientStatus | "All";
	sort: ClientSortOption;
	onSearchChange: (search: string) => void;
	onStatusChange: (status: ClientStatus | "All") => void;
	onSortChange: (sort: ClientSortOption) => void;
};

const statuses: ClientStatus[] = ["Active", "Inactive", "On Hold", "Former"];

export default function ClientsToolbar({
	search,
	status,
	sort,
	onSearchChange,
	onStatusChange,
	onSortChange,
}: ClientsToolbarProps) {
	function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
		onSearchChange(event.target.value);
	}

	function handleStatusChange(event: ChangeEvent<HTMLSelectElement>) {
		const value = event.target.value;
		if (value === "All") {
			onStatusChange(value);
			return;
		}

		const selectedStatus = statuses.find((option) => option === value);
		if (selectedStatus) onStatusChange(selectedStatus);
	}

	function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
		const value = event.target.value;
		if (value === "name" || value === "value" || value === "projects") {
			onSortChange(value);
		}
	}

	return (
		<div className="flex flex-col gap-3 border-b p-3 lg:flex-row lg:items-center lg:justify-between">
			<div className="relative w-full lg:max-w-sm">
				<Search
					className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<Input
					value={search}
					onChange={handleSearchChange}
					placeholder="Search clients..."
					className="pl-8"
					aria-label="Search clients"
				/>
			</div>
			<div className="flex flex-wrap items-center gap-2">
				<NativeSelect
					value={status}
					onChange={handleStatusChange}
					aria-label="Filter clients by status"
				>
					<NativeSelectOption value="All">Status: All</NativeSelectOption>
					<NativeSelectOption value="Active">Status: Active</NativeSelectOption>
					<NativeSelectOption value="Inactive">Status: Inactive</NativeSelectOption>
					<NativeSelectOption value="On Hold">Status: On Hold</NativeSelectOption>
					<NativeSelectOption value="Former">Status: Former</NativeSelectOption>
				</NativeSelect>
				<NativeSelect
					value={sort}
					onChange={handleSortChange}
					aria-label="Sort clients"
				>
					<NativeSelectOption value="name">Sort: Name</NativeSelectOption>
					<NativeSelectOption value="value">Sort: Total Value</NativeSelectOption>
					<NativeSelectOption value="projects">Sort: Active Projects</NativeSelectOption>
				</NativeSelect>
			</div>
		</div>
	);
}
