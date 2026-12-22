'use client';
import { useMemo, useState, type ChangeEvent } from "react";
import { Mail } from "lucide-react";
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import LeadsToolbar from "./LeadsToolbar";
import LeadTableRow from "./LeadTableRow";
import LeadsCards from "./LeadsCards";
import { leads as initialLeads, type LeadStatus, type Lead } from "./leads-data";

const statusCards: { status: LeadStatus; dotColor: string }[] = [
	{ status: "New Lead", dotColor: "#2563eb" },
	{ status: "Interested", dotColor: "#10b981" },
	{ status: "Discovery", dotColor: "#0ea5e9" },
	{ status: "Proposal Sent", dotColor: "#8b5cf6" },
	{ status: "Negotiating", dotColor: "#f59e0b" },
	{ status: "On Hold", dotColor: "#64748b" },
	{ status: "Converted", dotColor: "#22c55e" },
	{ status: "Rejected", dotColor: "#f43f5e" },
	{ status: "Contacted", dotColor: "#3b82f6" },
];

const possibleStatuses: LeadStatus[] = statusCards.map((card) => card.status);

export default function LeadsTable() {
	const [leads, setLeads] = useState(initialLeads);
	const [selectedLeadIds, setSelectedLeadIds] = useState<Set<number>>(new Set());
	const [bulkStatus, setBulkStatus] = useState<LeadStatus | "">("");
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState<LeadStatus | "All">("All");
	const [source, setSource] = useState<Lead["source"] | "All">("All");
	const [sort, setSort] = useState("updated");

	const filteredLeads = useMemo(() => {
		const normalizedSearch = search.trim().toLowerCase();
		let matchingLeads: Lead[];

		if (normalizedSearch) {
			matchingLeads = leads.filter((lead) =>
				lead.name.toLowerCase().includes(normalizedSearch) ||
				lead.businessType.toLowerCase().includes(normalizedSearch),
			);
		} else {
			matchingLeads = leads.filter((lead) => {
				const matchesStatus = status === "All" || lead.status === status;
				const matchesSource = source === "All" || lead.source === source;
				return matchesStatus && matchesSource;
			});
		}

		return [...matchingLeads].sort((first, second) => {
			if (sort === "value-desc") return second.value - first.value;
			if (sort === "name") return first.name.localeCompare(second.name);
			return Date.parse(second.lastOutreach) - Date.parse(first.lastOutreach);
		});
	}, [leads, search, status, source, sort]);

	const selectedVisibleCount = filteredLeads.filter((lead) => selectedLeadIds.has(lead.id)).length;
	const allVisibleSelected = filteredLeads.length > 0 && selectedVisibleCount === filteredLeads.length;

	function onSelectionChange(id: number, checked: boolean) {
		setSelectedLeadIds((current) => {
			const next = new Set(current);
			if (checked) next.add(id);
			else next.delete(id);
			return next;
		});
	}

	function onSelectVisibleChange(checked: boolean) {
		setSelectedLeadIds((current) => {
			const next = new Set(current);
			for (const lead of filteredLeads) {
				if (checked) next.add(lead.id);
				else next.delete(lead.id);
			}
			return next;
		});
	}

	function onLeadStatusChange(id: number, nextStatus: LeadStatus) {
		setLeads((current) => current.map((lead) =>
			lead.id === id ? { ...lead, status: nextStatus } : lead,
		));
	}

	function onBulkStatusChange(event: ChangeEvent<HTMLSelectElement>) {
		const nextStatus = possibleStatuses.find((option) => option === event.target.value);
		setBulkStatus(nextStatus ?? "");
	}

	function onUpdateStatus() {
		if (!bulkStatus) return;
		setLeads((current) => current.map((lead) =>
			selectedLeadIds.has(lead.id) ? { ...lead, status: bulkStatus } : lead,
		));
	}

	function onClearSelection() {
		setSelectedLeadIds(new Set());
		setBulkStatus("");
	}

	function onSearchChange(nextSearch: string) {
		setSearch(nextSearch);
	}

	function onStatusChange(nextStatus: LeadStatus | "All") {
		setStatus(nextStatus);
	}

	function onSourceChange(nextSource: Lead["source"] | "All") {
		setSource(nextSource);
	}

	function onSortChange(nextSort: string) {
		setSort(nextSort);
	}
	
	return (
		<>
			<div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 2xl:grid-cols-9">
				{statusCards.map(({ status, dotColor }) => (
					<LeadsCards
						key={status}
						status={status}
						count={leads.filter((lead) => lead.status === status).length}
						dotColor={dotColor}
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
					onStatusChange={onStatusChange}
					onSourceChange={onSourceChange}
					onSortChange={onSortChange}
				/>
				{selectedLeadIds.size > 0 && (
					<div className="flex flex-wrap items-center gap-2 border-b p-3">
						<span className="text-sm font-medium">{selectedLeadIds.size} selected</span>
						<NativeSelect
							aria-label="Bulk status"
							value={bulkStatus}
							onChange={onBulkStatusChange}
						>
							<NativeSelectOption value="">Select status</NativeSelectOption>
							{possibleStatuses.map((possibleStatus) => (
								<NativeSelectOption key={possibleStatus} value={possibleStatus}>
									{possibleStatus}
								</NativeSelectOption>
							))}
						</NativeSelect>
						<Button type="button" disabled={!bulkStatus} onClick={onUpdateStatus}>
							Update Status
						</Button>
						{leads.every((lead) => !selectedLeadIds.has(lead.id) || lead.status === "New Lead") && (
							<Button type="button" variant="outline">
								<Mail aria-hidden="true" />
								Email Cold Outreach
							</Button>
						)}
						<Button type="button" variant="outline" onClick={onClearSelection}>
							Clear Selection
						</Button>
					</div>
				)}
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="w-12">
								<Checkbox
									aria-label="Select all visible leads"
									checked={allVisibleSelected}
									indeterminate={selectedVisibleCount > 0 && !allVisibleSelected}
									onCheckedChange={onSelectVisibleChange}
									disabled={filteredLeads.length === 0}
									className="data-indeterminate:border-primary data-indeterminate:bg-primary [&_[data-slot=checkbox-indicator][data-indeterminate]]:h-0.5 [&_[data-slot=checkbox-indicator][data-indeterminate]]:w-2 [&_[data-slot=checkbox-indicator][data-indeterminate]]:rounded-full [&_[data-slot=checkbox-indicator][data-indeterminate]]:bg-primary-foreground [&_[data-slot=checkbox-indicator][data-indeterminate]>svg]:hidden"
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
								id={lead.id}
								name={lead.name}
								businessType={lead.businessType}
								value={lead.value}
								source={lead.source}
								sourceDetail={lead.sourceDetail}
								status={lead.status}
								lastOutreach={lead.lastOutreach}
								possibleStatuses={possibleStatuses}
								selected={selectedLeadIds.has(lead.id)}
								onSelectionChange={onSelectionChange}
								onLeadStatusChange={onLeadStatusChange}
							/>
						))}
					</TableBody>
				</Table>
			</div>
		</>
	);
}
