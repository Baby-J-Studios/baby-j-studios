import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportMetrics from "./ReportMetrics";
import { ReportBarChart, ReportTrendChart } from "./ReportCharts";
import type { ReportData } from "./report-calculations";

export default function ClientsTab({ data }: { data: ReportData }) {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Clients", value: String(data.clients.length) },
				{ label: "New Clients", value: String(data.clients.length) },
				{ label: "Active Clients", value: String(data.clients.filter((client) => client.status === "Active").length) },
			]} />
			<div className="grid gap-4 lg:grid-cols-2">
				<ReportTrendChart title="Client Growth Over Time" data={data.clientGrowth} />
				<ReportBarChart title="Revenue by Client" data={data.revenueByClient.map((client) => ({ label: client.shortName, value: client.revenue }))} />
			</div>
			<Card>
				<CardHeader><CardTitle>Client Summary</CardTitle></CardHeader>
				<CardContent>
					<Table aria-label="Client summary">
						<TableHeader><TableRow><TableHead>Client</TableHead><TableHead>Projects</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
						<TableBody>
							{data.clients.length === 0 && <TableRow><TableCell colSpan={3} className="text-center text-muted-foreground">No records for this date range.</TableCell></TableRow>}
							{data.clients.map((client) => <TableRow key={client.name}><TableCell>{client.name}</TableCell><TableCell>{data.projects.filter((project) => project.client === client.name).length}</TableCell><TableCell><Badge variant="secondary">{client.status}</Badge></TableCell></TableRow>)}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
}
