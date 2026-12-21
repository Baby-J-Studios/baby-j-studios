"use client";

import { useMemo, useState } from "react";
import { Ellipsis } from "lucide-react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LeadsToolbar from "./LeadsToolbar";
import LeadStatusBadge from "./LeadStatusBadge";

type LeadStatus =
	| "New"
	| "Contacted"
	| "In Discussion"
	| "Proposal Sent";

type Lead = {
	id: number;
	name: string;
	businessType: string;
	value: number;
	source: "Cold Outreach" | "Referral" | "Networking";
	sourceDetail?: string;
	status: LeadStatus;
	lastOutreach: string;
	updatedAt: number;
};

const leads: Lead[] = [
	{
		id: 1,
		name: "Riverside Cafe",
		businessType: "Restaurant",
		value: 2200,
		source: "Cold Outreach",
		status: "In Discussion",
		lastOutreach: "Dec 14, 2026",
		updatedAt: 8,
	},
	{
		id: 2,
		name: "Summit Fitness",
		businessType: "Fitness Studio",
		value: 1800,
		source: "Referral",
		sourceDetail: "Truman",
		status: "Contacted",
		lastOutreach: "Dec 12, 2026",
		updatedAt: 7,
	},
	{
		id: 3,
		name: "Oak & Ivy Florals",
		businessType: "Florist",
		value: 1500,
		source: "Cold Outreach",
		status: "New",
		lastOutreach: "Dec 11, 2026",
		updatedAt: 6,
	},
	{
		id: 4,
		name: "Pixel Print Co.",
		businessType: "Print Shop",
		value: 2500,
		source: "Referral",
		sourceDetail: "Leigh",
		status: "Proposal Sent",
		lastOutreach: "Dec 10, 2026",
		updatedAt: 5,
	},
	{
		id: 5,
		name: "Northstar Bakery",
		businessType: "Bakery",
		value: 1200,
		source: "Cold Outreach",
		status: "In Discussion",
		lastOutreach: "Dec 9, 2026",
		updatedAt: 4,
	},
	{
		id: 6,
		name: "Brightside Dental",
		businessType: "Dental Practice",
		value: 3200,
		source: "Networking",
		status: "New",
		lastOutreach: "Dec 8, 2026",
		updatedAt: 3,
	},
	{
		id: 7,
		name: "Greenline Landscaping",
		businessType: "Landscaping",
		value: 2100,
		source: "Referral",
		sourceDetail: "Maya",
		status: "Contacted",
		lastOutreach: "Dec 7, 2026",
		updatedAt: 2,
	},
	{
		id: 8,
		name: "Coastal Rentals",
		businessType: "Rental Agency",
		value: 2800,
		source: "Cold Outreach",
		status: "Proposal Sent",
		lastOutreach: "Dec 5, 2026",
		updatedAt: 1,
	},
];

export default function LeadsTable() {
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("All");
	const [source, setSource] = useState("All");
	const [sort, setSort] = useState("updated");
	const [selectedIds, setSelectedIds] = useState<number[]>([]);

	const filteredLeads = useMemo(() => {
		const normalizedSearch = search.trim().toLowerCase();
		const filtered = leads.filter((lead) => {
			const matchesSearch =
				!normalizedSearch ||
				lead.name.toLowerCase().includes(normalizedSearch) ||
				lead.businessType.toLowerCase().includes(normalizedSearch);
			const matchesStatus = status === "All" || lead.status === status;
			const matchesSource = source === "All" || lead.source === source;
			return matchesSearch && matchesStatus && matchesSource;
		});

		return [...filtered].sort((a, b) => {
			if (sort === "value-desc") return b.value - a.value;
			if (sort === "name") return a.name.localeCompare(b.name);
			return b.updatedAt - a.updatedAt;
		});
	}, [search, status, source, sort]);

	const allVisibleSelected =
		filteredLeads.length > 0 &&
		filteredLeads.every((lead) => selectedIds.includes(lead.id));

	const toggleAllVisible = (checked: boolean) => {
		setSelectedIds((current) => {
			const visibleIds = filteredLeads.map((lead) => lead.id);
			if (checked) return [...new Set([...current, ...visibleIds])];
			return current.filter((id) => !visibleIds.includes(id));
		});
	};

	const toggleLead = (id: number, checked: boolean) => {
		setSelectedIds((current) =>
			checked ? [...current, id] : current.filter((leadId) => leadId !== id),
		);
	};

	return (
		<div className="mt-6 overflow-hidden rounded-xl border bg-card shadow-sm">
			<LeadsToolbar
				search={search}
				status={status}
				source={source}
				sort={sort}
				onSearchChange={setSearch}
				onStatusChange={setStatus}
				onSourceChange={setSource}
				onSortChange={setSort}
			/>
			<Table>
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead className="w-12">
							<Checkbox
								aria-label="Select all visible leads"
								checked={allVisibleSelected}
								onCheckedChange={(checked) => toggleAllVisible(Boolean(checked))}
							/>
						</TableHead>
						<TableHead>Lead</TableHead>
						<TableHead>Business Type</TableHead>
						<TableHead>Value (Est.)</TableHead>
						<TableHead>Source</TableHead>
						<TableHead>Status</TableHead>
						<TableHead>Last Outreach</TableHead>
						<TableHead className="w-12">
							<span className="sr-only">Actions</span>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{filteredLeads.map((lead) => (
						<TableRow
							key={lead.id}
							data-state={selectedIds.includes(lead.id) ? "selected" : undefined}
						>
							<TableCell>
								<Checkbox
									aria-label={`Select ${lead.name}`}
									checked={selectedIds.includes(lead.id)}
									onCheckedChange={(checked) =>
										toggleLead(lead.id, Boolean(checked))
									}
								/>
							</TableCell>
							<TableCell className="font-medium">{lead.name}</TableCell>
							<TableCell>{lead.businessType}</TableCell>
							<TableCell>${lead.value.toLocaleString()}</TableCell>
							<TableCell>
								{lead.source}
								{lead.sourceDetail ? ` (${lead.sourceDetail})` : ""}
							</TableCell>
							<TableCell>
								<LeadStatusBadge status={lead.status} />
							</TableCell>
							<TableCell>{lead.lastOutreach}</TableCell>
							<TableCell>
								<DropdownMenu>
									<DropdownMenuTrigger>
										<Button
											variant="ghost"
											size="icon-sm"
											aria-label={`Actions for ${lead.name}`}
										>
											<Ellipsis />
										</Button>
									</DropdownMenuTrigger>
									<DropdownMenuContent align="end">
										<DropdownMenuItem>View lead</DropdownMenuItem>
										<DropdownMenuItem>Edit lead</DropdownMenuItem>
										<DropdownMenuItem variant="destructive">
											Archive lead
										</DropdownMenuItem>
									</DropdownMenuContent>
								</DropdownMenu>
							</TableCell>
						</TableRow>
					))}
					{filteredLeads.length === 0 && (
						<TableRow>
							<TableCell colSpan={8} className="h-32 text-center">
								<p className="font-medium">No leads found</p>
								<p className="mt-1 text-sm text-muted-foreground">
									Try changing your search or filters.
								</p>
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	);
}
