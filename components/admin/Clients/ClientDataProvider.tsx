"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { ClientRecord, ClientStatus, NewClientDetails } from "./clients-data";
import { initialClients } from "./clients-data";

type ClientDataContextValue = {
	clients: ClientRecord[];
	onCreateClient: (details: NewClientDetails) => void;
	updateClientStatus: (id: number, status: ClientStatus) => void;
};

const ClientDataContext = createContext<ClientDataContextValue | null>(null);

export function ClientDataProvider({ children }: { children: ReactNode }) {
	const [clients, setClients] = useState(initialClients);

	function onCreateClient(details: NewClientDetails) {
		setClients((current) => {
			const id = Math.max(0, ...current.map((client) => client.id)) + 1;
			const client: ClientRecord = {
				...details,
				id,
				website: "",
				location: "Location not provided",
				totalValue: 0,
				status: "Active",
				clientSince: new Intl.DateTimeFormat("en-US", {
					month: "short",
					day: "numeric",
					year: "numeric",
				}).format(new Date()),
				projects: [],
				notes: [],
				latestNote: "New client record.",
				invoices: [],
				contacts: [
					{
						name: details.contactName,
						email: details.email,
						role: "Primary Contact",
					},
				],
				outstandingBalance: 0,
				lastActivity: "Today",
				nextAction: null,
			};
			return [client, ...current];
		});
	}

	function updateClientStatus(id: number, status: ClientStatus) {
		setClients((current) =>
			current.map((client) =>
				client.id === id ? { ...client, status } : client,
			),
		);
	}

	return (
		<ClientDataContext.Provider
			value={{ clients, onCreateClient, updateClientStatus }}
		>
			{children}
		</ClientDataContext.Provider>
	);
}

export function useClientData() {
	const context = useContext(ClientDataContext);
	if (!context) {
		throw new Error("useClientData must be used within ClientDataProvider.");
	}
	return context;
}
