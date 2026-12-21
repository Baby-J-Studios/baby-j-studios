"use client";

import { useMemo, useState } from "react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import ClientsToolbar from "./ClientsToolbar";
import ClientTableRow from "./ClientTableRow";
import NewClientDialog from "./NewClientDialog";
import type { ClientRecord, ClientStatus } from "./clients-data";
import { useClientData } from "./ClientDataProvider";

export default function ClientsTable() {
	const { clients, onCreateClient } = useClientData();
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState<ClientStatus | "All">("All");
	const [sort, setSort] = useState("name");
	const [expandedIds, setExpandedIds] = useState<number[]>([]);
	const [newClientOpen, setNewClientOpen] = useState(false);

	const filteredClients = useMemo(() => {
		const normalizedSearch = search.trim().toLowerCase();
		const filtered = clients.filter((client) => {
			const matchesSearch =
				!normalizedSearch ||
				client.name.toLowerCase().includes(normalizedSearch) ||
				client.contactName.toLowerCase().includes(normalizedSearch);
			const matchesStatus = status === "All" || client.status === status;
			return matchesSearch && matchesStatus;
		});

		return filtered.sort((first, second) => {
			if (sort === "value") return second.totalValue - first.totalValue;
			if (sort === "projects") {
				const firstCount = countActiveProjects(first);
				const secondCount = countActiveProjects(second);
				return secondCount - firstCount;
			}
			return first.name.localeCompare(second.name);
		});
	}, [clients, search, sort, status]);

	function onSearchChange(nextSearch: string) {
		setSearch(nextSearch);
	}

	function onStatusChange(nextStatus: ClientStatus | "All") {
		setStatus(nextStatus);
	}

	function onSortChange(nextSort: string) {
		setSort(nextSort);
	}

	function onNewClient() {
		setNewClientOpen(true);
	}

	function onOpenChange(open: boolean) {
		setNewClientOpen(open);
	}

	function onToggleExpanded(clientId: number) {
		setExpandedIds((current) =>
			current.includes(clientId)
				? current.filter((expandedId) => expandedId !== clientId)
				: [...current, clientId],
		);
	}

	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm">
			<ClientsToolbar
				search={search}
				status={status}
				sort={sort}
				onSearchChange={onSearchChange}
				onStatusChange={onStatusChange}
				onSortChange={onSortChange}
				onNewClient={onNewClient}
			/>
			<Table>
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead>Client</TableHead>
						<TableHead>Primary Contact</TableHead>
						<TableHead>Active Projects</TableHead>
						<TableHead>Total Value</TableHead>
						<TableHead>Status</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{filteredClients.map((client) => {
						const isExpanded = expandedIds.includes(client.id);
						const activeProjectCount = countActiveProjects(client);

						return (
							<ClientTableRow
								key={client.id}
								client={client}
								isExpanded={isExpanded}
								activeProjectCount={activeProjectCount}
								onToggleExpanded={onToggleExpanded}
							/>
						);
					})}
					{filteredClients.length === 0 && (
						<TableRow>
							<TableCell colSpan={5} className="h-28 text-center">
								<p className="font-medium">No clients found</p>
								<p className="mt-1 text-sm text-muted-foreground">
									Change your search or status filter.
								</p>
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
			<NewClientDialog
				open={newClientOpen}
				onOpenChange={onOpenChange}
				onCreateClient={onCreateClient}
			/>
		</div>
	);
}

function countActiveProjects(client: ClientRecord) {
	return client.projects.filter((project) => project.status === "In Progress").length;
}
