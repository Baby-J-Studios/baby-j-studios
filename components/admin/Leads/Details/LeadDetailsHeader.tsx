import { ChevronDown, Globe2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LeadStatusBadge from "../LeadStatusBadge";
import type { Lead } from "../leads-data";

type LeadDetailsHeaderProps = {
	lead: Lead;
	onLogOutreach: () => void;
	onViewNotes: () => void;
};

export default function LeadDetailsHeader({
	lead,
	onLogOutreach,
	onViewNotes,
}: LeadDetailsHeaderProps) {
	return (
		<header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
			<div className="flex min-w-0 items-center gap-4">
				<div
					aria-hidden="true"
					className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-xl font-semibold text-secondary-foreground"
				>
					{getInitials(lead.name)}
				</div>
				<div className="min-w-0">
					<div className="flex flex-wrap items-center gap-2">
						<h1 className="text-2xl font-semibold tracking-tight">{lead.name}</h1>
						<LeadStatusBadge status={lead.status} />
					</div>
					<div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
						<a
							href={`https://${lead.website}`}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-1 hover:text-foreground"
						>
							<Globe2 className="size-4" aria-hidden="true" />
							{lead.website}
						</a>
						<span aria-hidden="true">·</span>
						<span className="inline-flex items-center gap-1">
							<MapPin className="size-4" aria-hidden="true" />
							{lead.location}
						</span>
					</div>
				</div>
			</div>

			<DropdownMenu>
				<DropdownMenuTrigger>
					<Button variant="outline">
						Actions
						<ChevronDown aria-hidden="true" />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end">
					<DropdownMenuItem onClick={onLogOutreach}>
						Log outreach
					</DropdownMenuItem>
					<DropdownMenuItem onClick={onViewNotes}>
						View notes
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
