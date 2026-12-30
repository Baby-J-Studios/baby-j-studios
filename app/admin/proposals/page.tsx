import NewProposalDialog from "@/components/admin/Proposals/NewProposalDialog";
import ProposalsView from "@/components/admin/Proposals/ProposalsView";

export default function ProposalsPage() {
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold">Proposals &amp; Contracts</h1>
					<p className="text-muted-foreground">Create, send, and manage proposals, scopes, and agreements.</p>
				</div>
				<NewProposalDialog />
			</div>
			<ProposalsView />
		</div>
	);
}
