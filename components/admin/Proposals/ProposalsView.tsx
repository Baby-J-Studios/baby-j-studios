"use client";

import { useState } from "react";
import { ClipboardPen } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ContractsView from "@/components/admin/Contracts/ContractsView";
import { contracts } from "@/components/admin/Contracts/contracts-data";
import ProposalsToolbar from "./ProposalsToolbar";
import ProposalsTable from "./ProposalsTable";
import { proposals as initialProposals, type ProposalStatus } from "./proposals-data";

export default function ProposalsView() {
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("all");
	const [client, setClient] = useState("all");
	const [proposals, setProposals] = useState(initialProposals);
	const normalizedSearch = search.trim().toLowerCase();
	const displayedProposals = proposals.filter((proposal) =>
		(proposal.id.toLowerCase().includes(normalizedSearch) || proposal.client.toLowerCase().includes(normalizedSearch)) &&
		(status === "all" || proposal.status === status) &&
		(client === "all" || proposal.client === client)
	);

	function onProposalStatusChange(id: string, nextStatus: ProposalStatus) {
		setProposals((current) => current.map((proposal) =>
			proposal.id === id ? { ...proposal, status: nextStatus } : proposal
		));
	}

	return (
		<Tabs defaultValue="proposals" className="gap-0">
			<TabsList variant="line" aria-label="Proposals and contracts sections" className="h-auto w-full justify-start overflow-x-auto rounded-none border-b p-0">
				<TabsTrigger value="proposals" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Proposals (4)</TabsTrigger>
				<TabsTrigger value="contracts" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Contracts ({contracts.length})</TabsTrigger>
				<TabsTrigger value="templates" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Templates (Coming soon)</TabsTrigger>
			</TabsList>
			<TabsContent value="proposals" className="mt-4 space-y-4">
				<ProposalsToolbar
					search={search}
					status={status}
					client={client}
					onSearchChange={setSearch}
					onStatusChange={setStatus}
					onClientChange={setClient}
				/>
				<ProposalsTable proposals={displayedProposals} onProposalStatusChange={onProposalStatusChange} />
			</TabsContent>
			<TabsContent value="contracts" className="mt-4" keepMounted>
				<ContractsView />
			</TabsContent>
			<TabsContent value="templates" className="mt-4">
				<div className="flex flex-col items-center justify-center gap-3 rounded-xl border bg-muted p-12 text-center">
					<ClipboardPen className="mb-2 h-12 w-12 text-muted-foreground" />
					<h2 className="text-xl font-semibold">Templates</h2>
					<p className="text-muted-foreground">Uhh Pass..</p>
					<p className="max-w-sm text-sm text-muted-foreground">Come back to me later.</p>
				</div>
			</TabsContent>
		</Tabs>
	);
}
