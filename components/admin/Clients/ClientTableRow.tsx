import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import {
	TableCell,
	TableRow,
} from "@/components/ui/table";
import ClientExpandedDetails from "./ClientExpandedDetails";
import ClientStatusSelect from "./ClientStatusSelect";
import type { ClientRecord } from "./clients-data";

type ClientTableRowProps = {
	client: ClientRecord;
	isExpanded: boolean;
	activeProjectCount: number;
	onToggleExpanded: (clientId: number) => void;
};

export default function ClientTableRow({
	client,
	isExpanded,
	activeProjectCount,
	onToggleExpanded,
}: ClientTableRowProps) {
	function handleToggleExpanded() {
		onToggleExpanded(client.id);
	}

	return (
		<>
			<TableRow data-state={isExpanded ? "selected" : undefined}>
				<TableCell>
					<div className="flex items-center gap-2">
						<button
							type="button"
							className="rounded text-muted-foreground hover:text-foreground"
							aria-label={`${isExpanded ? "Collapse" : "Expand"} ${client.name} details`}
							aria-expanded={isExpanded}
							onClick={handleToggleExpanded}
						>
							{isExpanded ? (
								<ChevronDown className="size-4" aria-hidden="true" />
							) : (
								<ChevronRight className="size-4" aria-hidden="true" />
							)}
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
				<TableCell>{activeProjectCount}</TableCell>
				<TableCell>${client.totalValue.toLocaleString()}</TableCell>
				<TableCell>
					<ClientStatusSelect
						clientId={client.id}
						status={client.status}
					/>
				</TableCell>
			</TableRow>
			{isExpanded && (
				<TableRow>
					<TableCell colSpan={5} className="p-0 whitespace-normal">
						<ClientExpandedDetails client={client} />
					</TableCell>
				</TableRow>
			)}
		</>
	);
}
