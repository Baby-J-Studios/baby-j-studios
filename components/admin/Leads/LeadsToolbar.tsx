"use client";

import type { ChangeEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import type { Lead, LeadStatus } from "./leads-data";

type LeadsToolbarProps = {
	search: string;
	status: LeadStatus | "All";
	source: Lead["source"] | "All";
	sort: string;
	onSearchChange: (search: string) => void;
	onStatusChange: (status: LeadStatus | "All") => void;
	onSourceChange: (source: Lead["source"] | "All") => void;
	onSortChange: (sort: string) => void;
};

const statuses: LeadStatus[] = [
	"New Lead",
	"Contacted",
	"Interested",
	"Discovery",
	"Proposal Sent",
	"Negotiating",
	"On Hold",
	"Converted",
	"Rejected",
];

const sources: Lead["source"][] = ["Cold Outreach", "Referral", "Networking"];

export default function LeadsToolbar({
	search,
	status,
	source,
	sort,
	onSearchChange,
	onStatusChange,
	onSourceChange,
	onSortChange,
}: LeadsToolbarProps) {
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

	function handleSourceChange(event: ChangeEvent<HTMLSelectElement>) {
		const value = event.target.value;
		if (value === "All") {
			onSourceChange(value);
			return;
		}

		const selectedSource = sources.find((option) => option === value);
		if (selectedSource) onSourceChange(selectedSource);
	}

	function handleSortChange(event: ChangeEvent<HTMLSelectElement>) {
		const value = event.target.value;
		if (value === "updated" || value === "value-desc" || value === "name") {
			onSortChange(value);
		}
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
					<NativeSelectOption value="New Lead">Status: New Lead</NativeSelectOption>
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
