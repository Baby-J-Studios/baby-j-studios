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
	lead,
	possibleStatuses,
}: {
	lead: Lead;
	possibleStatuses: LeadStatus[];
}) {
	return (
		<TableRow>
			<TableCell>
				<Checkbox
					aria-label={`Select ${lead.name}`}
					checked={false}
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
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button
							variant="ghost"
							size="icon-sm"
							aria-label={`Lead status: ${lead.status}`}
						>
							<LeadStatusBadge status={lead.status} />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						{possibleStatuses.map((status) => (
							<DropdownMenuItem key={status}>
								<LeadStatusBadge status={status} />
							</DropdownMenuItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</TableCell>
			<TableCell>{lead.lastOutreach}</TableCell>
			<TableCell>
				<Button
					variant="ghost"
					size="icon-sm"
					aria-label={`Actions for ${lead.name}`}
				>
					<Ellipsis />
				</Button>
			</TableCell>
		</TableRow>
	);
}
