"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import ClientsToolbar from "./ClientsToolbar";
import ClientStatusSelect from "./ClientStatusSelect";
import ClientExpandedDetails from "./ClientExpandedDetails";
import NewClientDialog from "./NewClientDialog";
import type { ClientRecord, ClientStatus } from "./clients-data";
import { useClientData } from "./ClientDataProvider";

export default function ClientsTable() {
	const { clients, addClient, updateClientStatus } = useClientData();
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

	function toggleExpanded(id: number) {
		setExpandedIds((current) =>
			current.includes(id)
				? current.filter((expandedId) => expandedId !== id)
				: [...current, id],
		);
	}

	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm">
			<ClientsToolbar
				search={search}
				status={status}
				sort={sort}
				onSearchChange={setSearch}
				onStatusChange={setStatus}
				onSortChange={setSort}
				onNewClient={() => setNewClientOpen(true)}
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

						return (
							<ClientRows
								key={client.id}
								client={client}
								isExpanded={isExpanded}
								onToggle={() => toggleExpanded(client.id)}
								onStatusChange={(nextStatus) =>
									updateClientStatus(client.id, nextStatus)
								}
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
				onOpenChange={setNewClientOpen}
				onCreate={addClient}
			/>
		</div>
	);
}

function ClientRows({
	client,
	isExpanded,
	onToggle,
	onStatusChange,
}: {
	client: ClientRecord;
	isExpanded: boolean;
	onToggle: () => void;
	onStatusChange: (status: ClientStatus) => void;
}) {
	return (
		<>
			<TableRow data-state={isExpanded ? "selected" : undefined}>
				<TableCell>
					<div className="flex items-center gap-2">
						<button
							type="button"
							className="rounded text-muted-foreground hover:text-foreground"
							aria-label={`${isExpanded ? "Collapse" : "Expand"} ${client.name} details`}
							aria-expanded={isExpanded}
							onClick={onToggle}
						>
							{isExpanded ? (
								<ChevronDown className="size-4" aria-hidden="true" />
							) : (
								<ChevronRight className="size-4" aria-hidden="true" />
							)}
						</button>
						<Link
							href={`/admin/clients/${client.id}`}
							className="font-medium underline-offset-4 hover:underline"
						>
							{client.name}
						</Link>
					</div>
				</TableCell>
				<TableCell>{client.contactName}</TableCell>
				<TableCell>{countActiveProjects(client)}</TableCell>
				<TableCell>${client.totalValue.toLocaleString()}</TableCell>
				<TableCell>
					<ClientStatusSelect
						status={client.status}
						onStatusChange={onStatusChange}
					/>
				</TableCell>
			</TableRow>
			{isExpanded && (
				<TableRow>
					<TableCell colSpan={5} className="p-0 whitespace-normal">
						<ClientExpandedDetails client={client} />
					</TableCell>
				</TableRow>
			)}
		</>
	);
}

function countActiveProjects(client: ClientRecord) {
	return client.projects.filter((project) => project.status === "In Progress").length;
}
