"use client";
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
	selected,
	onSelectionChange,
	onLeadStatusChange,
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
	selected: boolean;
	onSelectionChange: (id: number, checked: boolean) => void;
	onLeadStatusChange: (id: number, status: LeadStatus) => void;
}) {
	return (
		<TableRow>
			<TableCell>
				<Checkbox
					aria-label={`Select ${name}`}
					checked={selected}
					onCheckedChange={(checked) => onSelectionChange(id, checked)}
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
				{status === "New Lead" || !source
					? "-"
					: `${source}${sourceDetail ? ` (${sourceDetail})` : ""}`}
			</TableCell>
			<TableCell>
				<DropdownMenu>
					<DropdownMenuTrigger>
						<Button
							variant="ghost"
							size="icon-sm"
							aria-label={`Lead status: ${status}`}
						>
							<LeadStatusBadge status={status} />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						{possibleStatuses.map((possibleStatus) => (
							<DropdownMenuItem key={possibleStatus} onClick={() => onLeadStatusChange(id, possibleStatus)}>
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
