"use client";

import { useMemo, useState } from "react";
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import ClientsToolbar from "./ClientsToolbar";
import ClientTableRow from "./ClientTableRow";
import { initialClients, type ClientRecord, type ClientStatus } from "./clients-data";

type ClientSortOption = "name" | "value" | "projects";

export default function ClientsTable() {
	const clients: ClientRecord[] = initialClients;
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState<ClientStatus | "All">("All");
	const [sort, setSort] = useState<ClientSortOption>("name");

	const filteredClients = useMemo(() => {
		const normalizedSearch = search.trim().toLowerCase();
		let matchingClients: ClientRecord[];

		if (normalizedSearch) {
			matchingClients = clients.filter((client) =>
				client.name.toLowerCase().includes(normalizedSearch) ||
				client.contactName.toLowerCase().includes(normalizedSearch),
			);
		} else if (status === "All") {
			matchingClients = clients;
		} else {
			matchingClients = clients.filter(
				(client) => client.status === status,
			);
		}

		return [...matchingClients].sort((first, second) => {
			if (sort === "value") return second.totalValue - first.totalValue;
			if (sort === "projects") {
				return second.activeProjectCount - first.activeProjectCount;
			}
			return first.name.localeCompare(second.name);
		});
	}, [clients, search, status, sort]);

	function onSearchChange(nextSearch: string) {
		setSearch(nextSearch);
	}

	function onStatusChange(nextStatus: ClientStatus | "All") {
		setStatus(nextStatus);
	}

	function onSortChange(nextSort: ClientSortOption) {
		setSort(nextSort);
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
					{filteredClients.map((client) => (
						<ClientTableRow
							key={client.id}
							id={client.id}
							name={client.name}
							contactName={client.contactName}
							email={client.email}
							service={client.service}
							location={client.location}
							activeProjectCount={client.activeProjectCount}
							totalValue={client.totalValue}
							status={client.status}
							latestNote={client.latestNote}
							projects={client.projects}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
