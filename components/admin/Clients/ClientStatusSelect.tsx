"use client";

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useClientData } from "./ClientDataProvider";
import ClientStatusBadge from "./ClientStatusBadge";
import type { ClientStatus } from "./clients-data";

const statuses: ClientStatus[] = ["Active", "Inactive", "On Hold", "Former"];

export default function ClientStatusSelect({
	clientId,
	status,
}: {
	clientId: number;
	status: ClientStatus;
}) {
	const { updateClientStatus } = useClientData();

	function onStatusChange(nextStatus: ClientStatus) {
		updateClientStatus(clientId, nextStatus);
	}

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={`Change client status, currently ${status}`}
				className="cursor-pointer rounded-full"
			>
				<ClientStatusBadge status={status} />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start">
				{statuses.map((option) => (
					<ClientStatusOption
						key={option}
						status={option}
						onStatusChange={onStatusChange}
					/>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

function ClientStatusOption({
	status,
	onStatusChange: selectStatus,
}: {
	status: ClientStatus;
	onStatusChange: (status: ClientStatus) => void;
}) {
	function onStatusChange() {
		selectStatus(status);
	}

	return (
		<DropdownMenuItem onClick={onStatusChange}>
			<ClientStatusBadge status={status} />
		</DropdownMenuItem>
	);
}
