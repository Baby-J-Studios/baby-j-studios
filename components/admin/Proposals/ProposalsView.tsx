"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProposalsToolbar from "./ProposalsToolbar";
import ProposalsTable from "./ProposalsTable";
import { proposals } from "./proposals-data";

export default function ProposalsView() {
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("all");
	const [client, setClient] = useState("all");
	const normalizedSearch = search.trim().toLowerCase();
	const displayedProposals = proposals.filter((proposal) =>
		(proposal.id.toLowerCase().includes(normalizedSearch) || proposal.client.toLowerCase().includes(normalizedSearch)) &&
		(status === "all" || proposal.status === status) &&
		(client === "all" || proposal.client === client)
	);

	return (
		<Tabs defaultValue="proposals" className="gap-0">
			<TabsList variant="line" aria-label="Proposals and contracts sections" className="h-auto w-full justify-start overflow-x-auto rounded-none border-b p-0">
				<TabsTrigger value="proposals" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Proposals (4)</TabsTrigger>
				<TabsTrigger value="contracts" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Contracts (3)</TabsTrigger>
				<TabsTrigger value="templates" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Templates</TabsTrigger>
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
				<ProposalsTable proposals={displayedProposals} />
			</TabsContent>
			<TabsContent value="contracts" className="mt-4">
				<p className="text-muted-foreground">Contracts coming soon.</p>
			</TabsContent>
			<TabsContent value="templates" className="mt-4">
				<p className="text-muted-foreground">Templates coming soon.</p>
			</TabsContent>
		</Tabs>
	);
}
