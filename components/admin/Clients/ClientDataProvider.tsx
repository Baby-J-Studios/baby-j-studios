"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { ClientRecord, ClientStatus, NewClientDetails } from "./clients-data";
import { initialClients } from "./clients-data";

type ClientDataContextValue = {
	clients: ClientRecord[];
	addClient: (details: NewClientDetails) => void;
	updateClientStatus: (id: number, status: ClientStatus) => void;
};

const ClientDataContext = createContext<ClientDataContextValue | null>(null);

export function ClientDataProvider({ children }: { children: ReactNode }) {
	const [clients, setClients] = useState(initialClients);

	function addClient(details: NewClientDetails) {
		setClients((current) => {
			const id = Math.max(0, ...current.map((client) => client.id)) + 1;
			const client: ClientRecord = {
				...details,
				id,
				location: "Location not provided",
				totalValue: 0,
				status: "Active",
				projects: [],
				latestNote: "New client record.",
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
			value={{ clients, addClient, updateClientStatus }}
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
