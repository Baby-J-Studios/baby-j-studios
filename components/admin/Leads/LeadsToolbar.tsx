"use client";

import type { ChangeEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";

type LeadsToolbarProps = {
	search: string;
	status: string;
	source: string;
	sort: string;
	onSearchChange: (value: string) => void;
	onStatusFilterChange: (value: string) => void;
	onSourceChange: (value: string) => void;
	onSortChange: (value: string) => void;
};

export default function LeadsToolbar({
	search,
	status,
	source,
	sort,
	onSearchChange,
	onStatusFilterChange,
	onSourceChange,
	onSortChange,
}: LeadsToolbarProps) {
	function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
		onSearchChange(event.target.value);
	}

	function handleStatusChange(event: ChangeEvent<HTMLSelectElement>) {
		onStatusFilterChange(event.target.value);
	}

	function handleSourceChange(event: ChangeEvent<HTMLSelectElement>) {
		onSourceChange(event.target.value);
	}

	function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
		onSortChange(event.target.value);
	}

	return (
		<div className="flex flex-col gap-2 border-b p-3 lg:flex-row lg:items-center lg:justify-between">
			<div className="relative w-full lg:max-w-sm">
				<Search
					className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<Input
					value={search}
					onChange={handleSearchChange}
					placeholder="Search leads..."
					className="pl-8"
					aria-label="Search leads"
				/>
			</div>
			<div className="flex flex-wrap gap-2">
				<NativeSelect
					value={status}
					onChange={handleStatusChange}
					aria-label="Filter by status"
				>
					<NativeSelectOption value="All">Status: All</NativeSelectOption>
					<NativeSelectOption value="Contacted">Status: Contacted</NativeSelectOption>
					<NativeSelectOption value="Interested">Status: Interested</NativeSelectOption>
					<NativeSelectOption value="Discovery">Status: Discovery</NativeSelectOption>
					<NativeSelectOption value="Proposal Sent">Status: Proposal Sent</NativeSelectOption>
					<NativeSelectOption value="Negotiating">Status: Negotiating</NativeSelectOption>
					<NativeSelectOption value="On Hold">Status: On Hold</NativeSelectOption>
					<NativeSelectOption value="Converted">Status: Converted</NativeSelectOption>
					<NativeSelectOption value="Rejected">Status: Rejected</NativeSelectOption>
				</NativeSelect>
				<NativeSelect
					value={source}
					onChange={handleSourceChange}
					aria-label="Filter by source"
				>
					<NativeSelectOption value="All">Source: All</NativeSelectOption>
					<NativeSelectOption value="Cold Outreach">Cold Outreach</NativeSelectOption>
					<NativeSelectOption value="Referral">Referral</NativeSelectOption>
					<NativeSelectOption value="Networking">Networking</NativeSelectOption>
				</NativeSelect>
				<NativeSelect
					value={sort}
					onChange={handleSortChange}
					aria-label="Sort leads"
				>
					<NativeSelectOption value="updated">Sort: Updated</NativeSelectOption>
					<NativeSelectOption value="value-desc">Sort: Value</NativeSelectOption>
					<NativeSelectOption value="name">Sort: Name</NativeSelectOption>
				</NativeSelect>
			</div>
		</div>
	);
}
