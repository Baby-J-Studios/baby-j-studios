"use client";

import Link from "next/link";
import { useMemo, useState, type ComponentProps } from "react";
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
import LeadStatusSelect from "./LeadStatusSelect";
import LeadsCards from "./LeadsCards";
import { leads as initialLeads, type Lead, type LeadStatus } from "./leads-data";

const statuses: LeadStatus[] = [
	"Interested",
	"Discovery",
	"Proposal Sent",
	"Negotiating",
	"On Hold",
	"Converted",
	"Rejected",
	"Contacted",
];

const statusDotColors: Record<LeadStatus, string> = {
	Interested: "#10b981",
	Discovery: "#0ea5e9",
	"Proposal Sent": "#8b5cf6",
	Negotiating: "#f59e0b",
	"On Hold": "#64748b",
	Converted: "#22c55e",
	Rejected: "#f43f5e",
	Contacted: "#3b82f6",
};

type CheckboxChangeValue = Parameters<
	NonNullable<ComponentProps<typeof Checkbox>["onCheckedChange"]>
>[0];

export default function LeadsTable() {
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("All");
	const [source, setSource] = useState("All");
	const [sort, setSort] = useState("updated");
	const [selectedIds, setSelectedIds] = useState<number[]>([]);
	const [leads, setLeads] = useState<Lead[]>(initialLeads);

	function onSearchChange(nextSearch: string) {
		setSearch(nextSearch);
	}

	function onStatusFilterChange(nextStatus: string) {
		setStatus(nextStatus);
	}

	function onSourceChange(nextSource: string) {
		setSource(nextSource);
	}

	function onSortChange(nextSort: string) {
		setSort(nextSort);
	}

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
	}, [leads, search, status, source, sort]);

	const allVisibleSelected =
		filteredLeads.length > 0 &&
		filteredLeads.every((lead) => selectedIds.includes(lead.id));

	function handleToggleAllVisible(checkedValue: CheckboxChangeValue) {
		const checked = Boolean(checkedValue);
		setSelectedIds((current) => {
			const visibleIds = filteredLeads.map((lead) => lead.id);
			if (checked) return [...new Set([...current, ...visibleIds])];
			return current.filter((id) => !visibleIds.includes(id));
		});
	}

	function onSelectionChange(leadId: number, checked: boolean) {
		setSelectedIds((current) =>
			checked
				? [...current, leadId]
				: current.filter((selectedLeadId) => selectedLeadId !== leadId),
		);
	}

	function onStatusChange(leadId: number, status: LeadStatus) {
		setLeads((current) =>
			current.map((lead) =>
				lead.id === leadId ? { ...lead, status } : lead,
			),
		);
	}

	return (
		<>
			<div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 2xl:grid-cols-8">
				{statuses.map((leadStatus) => (
					<LeadsCards
						key={leadStatus}
						status={leadStatus}
						count={leads.filter((lead) => lead.status === leadStatus).length}
						dotColor={statusDotColors[leadStatus]}
					/>
				))}
			</div>
			<div className="mt-6 overflow-hidden rounded-xl border bg-card shadow-sm">
				<LeadsToolbar
					search={search}
					status={status}
					source={source}
					sort={sort}
					onSearchChange={onSearchChange}
					onStatusFilterChange={onStatusFilterChange}
					onSourceChange={onSourceChange}
					onSortChange={onSortChange}
				/>
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="w-12">
								<Checkbox
									aria-label="Select all visible leads"
									checked={allVisibleSelected}
									onCheckedChange={handleToggleAllVisible}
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
							<LeadTableRow
								key={lead.id}
								lead={lead}
								isSelected={selectedIds.includes(lead.id)}
								onSelectionChange={onSelectionChange}
								onStatusChange={onStatusChange}
							/>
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
		</>
	);
}

function LeadTableRow({
	lead,
	isSelected,
	onSelectionChange,
	onStatusChange: updateLeadStatus,
}: {
	lead: Lead;
	isSelected: boolean;
	onSelectionChange: (leadId: number, isSelected: boolean) => void;
	onStatusChange: (leadId: number, status: LeadStatus) => void;
}) {
	function handleSelectionChange(checkedValue: CheckboxChangeValue) {
		onSelectionChange(lead.id, Boolean(checkedValue));
	}

	function onStatusChange(status: LeadStatus) {
		updateLeadStatus(lead.id, status);
	}

	return (
		<TableRow data-state={isSelected ? "selected" : undefined}>
			<TableCell>
				<Checkbox
					aria-label={`Select ${lead.name}`}
					checked={isSelected}
					onCheckedChange={handleSelectionChange}
				/>
			</TableCell>
			<TableCell className="font-medium">
				<Link
					href={`/admin/leads/${lead.id}`}
					className="underline-offset-4 hover:underline"
				>
					{lead.name}
				</Link>
			</TableCell>
			<TableCell>{lead.businessType}</TableCell>
			<TableCell>${lead.value.toLocaleString()}</TableCell>
			<TableCell>
				{lead.source}
				{lead.sourceDetail ? ` (${lead.sourceDetail})` : ""}
			</TableCell>
			<TableCell>
				<LeadStatusSelect
					status={lead.status}
					onStatusChange={onStatusChange}
				/>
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
	);
}
