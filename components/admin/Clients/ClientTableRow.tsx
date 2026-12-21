"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import {
	TableCell,
	TableRow,
} from "@/components/ui/table";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ClientStatusBadge from "./ClientStatusBadge";
import ClientContactInformation from "./ClientContactInformation";
import ClientLatestNotes from "./ClientLatestNotes";
import ClientProjectHistory from "./ClientProjectHistory";
import type { ClientProject, ClientStatus } from "./clients-data";

const possibleStatuses: ClientStatus[] = ["Active", "Inactive", "On Hold", "Former"];

export default function ClientTableRow({
	id,
	name,
	contactName,
	email,
	service,
	location,
	activeProjectCount,
	totalValue,
	status,
	latestNote,
	projects,
}: {
	id: number;
	name: string;
	contactName: string;
	email: string;
	service: string;
	location: string;
	activeProjectCount: number;
	totalValue: number;
	status: ClientStatus;
	latestNote: string;
	projects: ClientProject[];
}) {
	const [isExpanded, setIsExpanded] = useState(false);
	const [newStatus, setNewStatus] = useState(status);

	function handleToggleExpanded() {
		setIsExpanded(!isExpanded);
	}

	function handleStatusChange(nextStatus: ClientStatus) {
		setNewStatus(nextStatus);
	}

	return (
		<>
			<TableRow data-state={isExpanded ? "selected" : undefined}>
				<TableCell>
					<div className="flex items-center gap-2">
						<button
							type="button"
							className="rounded text-muted-foreground hover:text-foreground"
							aria-label={`${isExpanded ? "Collapse" : "Expand"} ${name} details`}
							aria-expanded={isExpanded}
							onClick={handleToggleExpanded}
						>
							{isExpanded ? (
								<ChevronDown className="size-4" aria-hidden="true" />
							) : (
								<ChevronRight className="size-4" aria-hidden="true" />
							)}
						</button>
						<Link
							href={`/admin/clients/${id}`}
							className="font-medium underline-offset-4 hover:underline"
						>
							{name}
						</Link>
					</div>
				</TableCell>
				<TableCell>{contactName}</TableCell>
				<TableCell>{activeProjectCount}</TableCell>
				<TableCell>${totalValue.toLocaleString()}</TableCell>
				<TableCell>
					<DropdownMenu>
						<DropdownMenuTrigger
							className="cursor-pointer rounded-full"
							aria-label={`Client status: ${newStatus}`}
						>
							<ClientStatusBadge status={newStatus} />
						</DropdownMenuTrigger>
						<DropdownMenuContent>
							{possibleStatuses.map((possibleStatus) => (
								<DropdownMenuItem
									key={possibleStatus}
									onClick={() => handleStatusChange(possibleStatus)}
								>
									<ClientStatusBadge status={possibleStatus} />
								</DropdownMenuItem>
							))}
						</DropdownMenuContent>
					</DropdownMenu>
				</TableCell>
			</TableRow>
			{isExpanded && (
				<TableRow>
					<TableCell colSpan={5} className="p-0 whitespace-normal">
						<div className="grid gap-3 bg-muted/30 p-3 sm:grid-cols-2 xl:grid-cols-3">
							<ClientContactInformation
								contactName={contactName}
								email={email}
								service={service}
								location={location}
							/>
							<ClientLatestNotes latestNote={latestNote} />
							<ClientProjectHistory
								projects={projects}
								activeProjectCount={activeProjectCount}
							/>
						</div>
					</TableCell>
				</TableRow>
			)}
		</>
	);
}
