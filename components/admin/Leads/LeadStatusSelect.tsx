"use client";

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LeadStatusBadge from "./LeadStatusBadge";
import type { LeadStatus } from "./leads-data";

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

export default function LeadStatusSelect({
	status,
	onStatusChange,
}: {
	status: LeadStatus;
	onStatusChange: (status: LeadStatus) => void;
}) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={`Change lead status, currently ${status}`}
				className="cursor-pointer rounded-full"
			>
				<LeadStatusBadge status={status} />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start">
				{statuses.map(function renderStatusOption(option) {
					function handleSelectStatus() {
						onStatusChange(option);
					}

					return (
						<DropdownMenuItem key={option} onClick={handleSelectStatus}>
							<LeadStatusBadge status={option} />
						</DropdownMenuItem>
					);
				})}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
