import { Ellipsis } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type { Proposal, ProposalStatus } from "./proposals-data";

const statusStyles: Record<ProposalStatus, string> = {
	Draft: "bg-slate-100 text-slate-700",
	Sent: "bg-blue-100 text-blue-700",
	"In Review": "bg-amber-100 text-amber-800",
	Approved: "bg-emerald-100 text-emerald-700",
};

export default function ProposalTableRow({ proposal }: { proposal: Proposal }) {
	return (
		<TableRow>
			<TableCell className="font-medium">{proposal.id}</TableCell>
			<TableCell>{proposal.client}</TableCell>
			<TableCell>{proposal.value}</TableCell>
			<TableCell><Badge className={statusStyles[proposal.status]}>{proposal.status}</Badge></TableCell>
			<TableCell>{proposal.sent}</TableCell>
			<TableCell>
				<Button type="button" variant="ghost" size="icon-sm" aria-label={`Actions for ${proposal.id}`} aria-disabled="true">
					<Ellipsis aria-hidden="true" />
				</Button>
			</TableCell>
		</TableRow>
	);
}
