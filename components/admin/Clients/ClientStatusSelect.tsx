"use client";

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ClientStatusBadge from "./ClientStatusBadge";
import type { ClientStatus } from "./clients-data";

const statuses: ClientStatus[] = ["Active", "Inactive", "On Hold", "Former"];

export default function ClientStatusSelect({
	status,
	onStatusChange,
}: {
	status: ClientStatus;
	onStatusChange: (status: ClientStatus) => void;
}) {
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
						onSelectStatus={onStatusChange}
					/>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

function ClientStatusOption({
	status,
	onSelectStatus,
}: {
	status: ClientStatus;
	onSelectStatus: (status: ClientStatus) => void;
}) {
	function handleSelectStatus() {
		onSelectStatus(status);
	}

	return (
		<DropdownMenuItem onClick={handleSelectStatus}>
			<ClientStatusBadge status={status} />
		</DropdownMenuItem>
	);
}
