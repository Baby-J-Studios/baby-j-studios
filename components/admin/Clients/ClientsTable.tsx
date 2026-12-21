import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import ClientsToolbar from "./ClientsToolbar";
import ClientTableRow from "./ClientTableRow";
import { initialClients } from "./clients-data";

export default function ClientsTable() {
	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm">
			<ClientsToolbar />
			<Table>
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead>Client</TableHead>
						<TableHead>Primary Contact</TableHead>
						<TableHead>Active Projects</TableHead>
						<TableHead>Total Value</TableHead>
						<TableHead>Status</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{initialClients.map((client) => (
						<ClientTableRow key={client.id} client={client} />
					))}
				</TableBody>
			</Table>
		</div>
	);
}
