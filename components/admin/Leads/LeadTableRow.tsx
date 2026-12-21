"use client";
import { useState } from "react";
import Link from "next/link";
import { Ellipsis } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
	TableCell,
	TableRow,
} from "@/components/ui/table";
import LeadStatusBadge from "./LeadStatusBadge";
import type { Lead, LeadStatus } from "./leads-data";

export default function LeadTableRow({
	id,
	name,
	businessType,
	value,
	source,
	sourceDetail,
	status,
	lastOutreach,
	possibleStatuses,
}: {
	id: number;
	name: string;
	businessType: string;
	value: number;
	source: Lead["source"];
	sourceDetail?: string;
	status: LeadStatus;
	lastOutreach: string;
	possibleStatuses: LeadStatus[];
}) {
	const [newStatus,setStatus] = useState<LeadStatus>(status);
	
	return (
		<TableRow>
			<TableCell>
				<Checkbox
					aria-label={`Select ${name}`}
					checked={false}
				/>
			</TableCell>
			<TableCell className="font-medium">
				<Link
					href={`/admin/leads/${id}`}
					className="underline-offset-4 hover:underline"
				>
					{name}
				</Link>
			</TableCell>
			<TableCell>{businessType}</TableCell>
			<TableCell>${value.toLocaleString()}</TableCell>
			<TableCell>
				{source}
				{sourceDetail ? ` (${sourceDetail})` : ""}
			</TableCell>
			<TableCell>
				<DropdownMenu>
					<DropdownMenuTrigger>
						<Button
							variant="ghost"
							size="icon-sm"
							aria-label={`Lead status: ${status}`}
						>
							<LeadStatusBadge status={newStatus} />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						{possibleStatuses.map((possibleStatus) => (
							<DropdownMenuItem key={possibleStatus} onClick={() => setStatus(possibleStatus)}>
								<LeadStatusBadge status={possibleStatus} />
							</DropdownMenuItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</TableCell>
			<TableCell>{lastOutreach}</TableCell>
			<TableCell>
				<Button
					variant="ghost"
					size="icon-sm"
					aria-label={`Actions for ${name}`}
				>
					<Ellipsis />
				</Button>
			</TableCell>
		</TableRow>
	);
}
