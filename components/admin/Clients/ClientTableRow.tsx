"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import {
	TableCell,
	TableRow,
} from "@/components/ui/table";
import ClientStatusBadge from "./ClientStatusBadge";
import ClientContactInformation from "./ClientContactInformation";
import ClientLatestNotes from "./ClientLatestNotes";
import ClientProjectHistory from "./ClientProjectHistory";
import type { ClientProject, ClientStatus } from "./clients-data";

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

	function handleToggleExpanded() {
		setIsExpanded(!isExpanded);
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
					<button
						type="button"
						className="cursor-pointer rounded-full"
						aria-label={`Client status: ${status}`}
					>
						<ClientStatusBadge status={status} />
					</button>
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
