"use client";

import { useState } from "react";
import ContractsToolbar from "./ContractsToolbar";
import ContractsTable from "./ContractsTable";
import { contracts as initialContracts, type ContractStatus } from "./contracts-data";

export default function ContractsView() {
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("all");
	const [client, setClient] = useState("all");
	const [contracts, setContracts] = useState(initialContracts);
	const normalizedSearch = search.trim().toLowerCase();
	const displayedContracts = contracts.filter((contract) =>
		(contract.id.toLowerCase().includes(normalizedSearch) || contract.client.toLowerCase().includes(normalizedSearch)) &&
		(status === "all" || contract.status === status) &&
		(client === "all" || contract.client === client)
	);

	function onContractStatusChange(id: string, nextStatus: ContractStatus) {
		setContracts((current) => current.map((contract) =>
			contract.id === id ? { ...contract, status: nextStatus } : contract
		));
	}

	function onSignedDateChange(id: string, signed: string) {
		setContracts((current) => current.map((contract) =>
			contract.id === id ? { ...contract, signed } : contract
		));
	}

	return (
		<div className="space-y-4">
			<ContractsToolbar
				search={search}
				status={status}
				client={client}
				onSearchChange={setSearch}
				onStatusChange={setStatus}
				onClientChange={setClient}
			/>
			<ContractsTable contracts={displayedContracts} onContractStatusChange={onContractStatusChange} onSignedDateChange={onSignedDateChange} />
		</div>
	);
}
