'use client';
import { useState } from "react";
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
import { leads, type LeadStatus } from "./leads-data";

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
				<LeadsToolbar />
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
						{leads.map((lead) => (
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
