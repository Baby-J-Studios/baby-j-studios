import DocumentActions from "@/components/admin/DocumentActions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";
import { proposalStatuses, type Proposal, type ProposalStatus } from "./proposals-data";

const statusStyles: Record<ProposalStatus, string> = {
	Draft: "bg-slate-100 text-slate-700",
	Sent: "bg-blue-100 text-blue-700",
	"In Review": "bg-amber-100 text-amber-800",
	Approved: "bg-emerald-100 text-emerald-700",
};

export default function ProposalTableRow({
	proposal,
	onProposalStatusChange,
}: {
	proposal: Proposal;
	onProposalStatusChange: (id: string, status: ProposalStatus) => void;
}) {
	return (
		<TableRow>
			<TableCell className="font-medium">{proposal.id}</TableCell>
			<TableCell>{proposal.client}</TableCell>
			<TableCell>{proposal.value}</TableCell>
			<TableCell>
				<DropdownMenu>
					<DropdownMenuTrigger render={<Button type="button" variant="ghost" className="h-auto p-0" aria-label={`Status for ${proposal.id}: ${proposal.status}`} />}>
						<Badge className={statusStyles[proposal.status]}>{proposal.status}</Badge>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						{proposalStatuses.map((status) => (
							<DropdownMenuItem key={status} onClick={() => onProposalStatusChange(proposal.id, status)}>{status}</DropdownMenuItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</TableCell>
			<TableCell>{proposal.sent}</TableCell>
			<TableCell>
				<DocumentActions id={proposal.id} />
			</TableCell>
		</TableRow>
	);
}
