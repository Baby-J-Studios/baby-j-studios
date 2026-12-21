import { ChevronDown, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ClientStatusBadge from "../ClientStatusBadge";
import type { ClientStatus } from "../clients-data";
import type { ClientTab } from "./ClientDetailTabs";

export default function ClientDetailHeader({
	name,
	status,
	clientSince,
	website,
	onTabChange,
}: {
	name: string;
	status: ClientStatus;
	clientSince: string;
	website: string;
	onTabChange: (tab: ClientTab) => void;
}) {
	return (
		<header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
			<div className="flex min-w-0 items-center gap-4">
				<div
					aria-hidden="true"
					className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-xl font-semibold text-secondary-foreground"
				>
					{getInitials(name)}
				</div>
				<div className="min-w-0">
					<div className="flex flex-wrap items-center gap-2">
						<h1 className="text-2xl font-semibold tracking-tight">{name}</h1>
						<ClientStatusBadge status={status} />
					</div>
					<div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
						<span>Client since {clientSince}</span>
						{website && (
							<>
								<span aria-hidden="true">·</span>
								<a
									href={`https://${website}`}
									target="_blank"
									rel="noreferrer"
									className="inline-flex items-center gap-1 hover:text-foreground"
								>
									<Globe2 className="size-4" aria-hidden="true" />
									{website}
								</a>
							</>
						)}
					</div>
				</div>
			</div>

			<DropdownMenu>
				<DropdownMenuTrigger render={<Button variant="outline" />}>
					Actions
					<ChevronDown aria-hidden="true" />
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end">
					<DropdownMenuItem onClick={() => onTabChange("Projects")}>
						View projects
					</DropdownMenuItem>
					<DropdownMenuItem onClick={() => onTabChange("Notes")}>
						View notes
					</DropdownMenuItem>
					<DropdownMenuItem onClick={() => onTabChange("Invoices")}>
						View invoices
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		</header>
	);
}

function getInitials(name: string) {
	return name
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part[0])
		.join("")
		.toUpperCase();
}
