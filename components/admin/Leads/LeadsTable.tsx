'use client';
import { useMemo, useState } from "react";
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import LeadsToolbar from "./LeadsToolbar";
import LeadTableRow from "./LeadTableRow";
import LeadsCards from "./LeadsCards";
import { leads, type LeadStatus, type Lead } from "./leads-data";

const statusCards: { status: LeadStatus; count: number; dotColor: string }[] = [
	{ status: "Interested", count: 1, dotColor: "#10b981" },
	{ status: "Discovery", count: 1, dotColor: "#0ea5e9" },
	{ status: "Proposal Sent", count: 1, dotColor: "#8b5cf6" },
	{ status: "Negotiating", count: 1, dotColor: "#f59e0b" },
	{ status: "On Hold", count: 1, dotColor: "#64748b" },
	{ status: "Converted", count: 1, dotColor: "#22c55e" },
	{ status: "Rejected", count: 1, dotColor: "#f43f5e" },
	{ status: "Contacted", count: 1, dotColor: "#3b82f6" },
];

const possibleStatuses: LeadStatus[] = statusCards.map((card) => card.status);

export default function LeadsTable() {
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
			<div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 2xl:grid-cols-8">
				{statusCards.map(({ status, count, dotColor }) => (
					<LeadsCards
						key={status}
						status={status}
						count={count}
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
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="w-12">
								<Checkbox
									aria-label="Select all visible leads"
									checked={false}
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
							/>
						))}
					</TableBody>
				</Table>
			</div>
		</>
	);
}
