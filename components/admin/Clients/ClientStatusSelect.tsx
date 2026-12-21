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
				{statuses.map(function renderStatusOption(option) {
					function handleSelectStatus() {
						onStatusChange(option);
					}

					return (
						<DropdownMenuItem key={option} onClick={handleSelectStatus}>
							<ClientStatusBadge status={option} />
						</DropdownMenuItem>
					);
				})}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
