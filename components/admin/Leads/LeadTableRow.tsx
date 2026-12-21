import Link from "next/link";
import { Ellipsis } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
	TableCell,
	TableRow,
} from "@/components/ui/table";
import LeadStatusBadge from "./LeadStatusBadge";
import type { Lead } from "./leads-data";

export default function LeadTableRow({ lead }: { lead: Lead }) {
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
				<button
					type="button"
					className="cursor-pointer rounded-full"
					aria-label={`Lead status: ${lead.status}`}
				>
					<LeadStatusBadge status={lead.status} />
				</button>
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
