import { ChevronRight } from "lucide-react";
import Link from "next/link";
import {
	TableCell,
	TableRow,
} from "@/components/ui/table";
import ClientStatusBadge from "./ClientStatusBadge";
import type { ClientRecord } from "./clients-data";

export default function ClientTableRow({ client }: { client: ClientRecord }) {
	return (
		<TableRow>
			<TableCell>
				<div className="flex items-center gap-2">
					<button
						type="button"
						className="rounded text-muted-foreground hover:text-foreground"
						aria-label={`Expand ${client.name} details`}
						aria-expanded={false}
					>
						<ChevronRight className="size-4" aria-hidden="true" />
					</button>
					<Link
						href={`/admin/clients/${client.id}`}
						className="font-medium underline-offset-4 hover:underline"
					>
						{client.name}
					</Link>
				</div>
			</TableCell>
			<TableCell>{client.contactName}</TableCell>
			<TableCell>{client.activeProjectCount}</TableCell>
			<TableCell>${client.totalValue.toLocaleString()}</TableCell>
			<TableCell>
				<button
					type="button"
					className="cursor-pointer rounded-full"
					aria-label={`Client status: ${client.status}`}
				>
					<ClientStatusBadge status={client.status} />
				</button>
			</TableCell>
		</TableRow>
	);
}
