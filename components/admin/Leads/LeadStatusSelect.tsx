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
				{statuses.map((option) => (
					<LeadStatusOption
						key={option}
						status={option}
						onSelectStatus={onStatusChange}
					/>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

function LeadStatusOption({
	status,
	onSelectStatus,
}: {
	status: LeadStatus;
	onSelectStatus: (status: LeadStatus) => void;
}) {
	function handleSelectStatus() {
		onSelectStatus(status);
	}

	return (
		<DropdownMenuItem onClick={handleSelectStatus}>
			<LeadStatusBadge status={status} />
		</DropdownMenuItem>
	);
}
