import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import ProposalTableRow from "./ProposalTableRow";
import type { Proposal } from "./proposals-data";

export default function ProposalsTable({ proposals }: { proposals: Proposal[] }) {
	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm">
			<Table aria-label="Proposals">
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead>Proposal ID</TableHead>
						<TableHead>Client</TableHead>
						<TableHead>Value</TableHead>
						<TableHead>Status</TableHead>
						<TableHead>Sent</TableHead>
						<TableHead>Actions</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{proposals.length === 0 && (
						<TableRow><TableCell colSpan={6} className="text-center text-muted-foreground"><span role="status">No proposals found.</span></TableCell></TableRow>
					)}
					{proposals.map((proposal) => (
						<ProposalTableRow key={proposal.id} proposal={proposal} />
					))}
				</TableBody>
			</Table>
		</div>
	);
}
