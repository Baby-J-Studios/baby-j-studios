import { ChevronDown, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ClientStatusBadge from "../ClientStatusBadge";
import type { ClientRecord } from "../clients-data";

export default function ClientDetailHeader({ client }: { client: ClientRecord }) {
	return (
		<header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
			<div className="flex min-w-0 items-center gap-4">
				<div
					aria-hidden="true"
					className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-xl font-semibold text-secondary-foreground"
				>
					{getInitials(client.name)}
				</div>
				<div className="min-w-0">
					<div className="flex flex-wrap items-center gap-2">
						<h1 className="text-2xl font-semibold tracking-tight">{client.name}</h1>
						<ClientStatusBadge status={client.status} />
					</div>
					<div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
						<span>Client since {client.clientSince}</span>
						{client.website && (
							<>
								<span aria-hidden="true">·</span>
								<a
									href={`https://${client.website}`}
									target="_blank"
									rel="noreferrer"
									className="inline-flex items-center gap-1 hover:text-foreground"
								>
									<Globe2 className="size-4" aria-hidden="true" />
									{client.website}
								</a>
							</>
						)}
					</div>
				</div>
			</div>

			<Button variant="outline">
				Actions
				<ChevronDown aria-hidden="true" />
			</Button>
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
