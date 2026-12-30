import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportMetrics from "./ReportMetrics";
import { ReportBarChart, ReportTrendChart } from "./ReportCharts";
import { clientRevenue } from "./reports-data";

const clientGrowth = [
	{ label: "Oct 2026", value: 3 },
	{ label: "Nov 2026", value: 4 },
	{ label: "Dec 2026", value: 6 },
];

const clients = [
	{ name: "Willow Bakery", projects: "2", status: "Active" },
	{ name: "Bloom Creative", projects: "1", status: "Active" },
	{ name: "Summit Fitness", projects: "1", status: "Active" },
	{ name: "Riverside Cafe", projects: "1", status: "Inactive" },
	{ name: "Maple & Pine Co.", projects: "1", status: "Inactive" },
	{ name: "Oak & Ivy Florals", projects: "0", status: "Inactive" },
];

export default function ClientsTab() {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Clients", value: "6" },
				{ label: "New Clients", value: "4" },
				{ label: "Active Clients", value: "3" },
			]} />
			<div className="grid gap-4 lg:grid-cols-2">
				<ReportTrendChart title="Client Growth Over Time" data={clientGrowth} />
				<ReportBarChart title="Revenue by Client" data={clientRevenue} />
			</div>
			<Card>
				<CardHeader><CardTitle>Client Summary</CardTitle></CardHeader>
				<CardContent>
					<Table aria-label="Client summary">
						<TableHeader><TableRow><TableHead>Client</TableHead><TableHead>Projects</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
						<TableBody>{clients.map((client) => <TableRow key={client.name}><TableCell>{client.name}</TableCell><TableCell>{client.projects}</TableCell><TableCell><Badge variant="secondary">{client.status}</Badge></TableCell></TableRow>)}</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
}
