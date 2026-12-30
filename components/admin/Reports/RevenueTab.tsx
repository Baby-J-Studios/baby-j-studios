import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportMetrics from "./ReportMetrics";
import { ReportDonutChart, ReportTrendChart } from "./ReportCharts";
import { revenueByService, revenueTrend } from "./reports-data";

const clients = [
	{ name: "Willow Bakery", invoices: "3", revenue: "$4,200" },
	{ name: "Bloom Creative", invoices: "2", revenue: "$3,200" },
	{ name: "Summit Fitness", invoices: "2", revenue: "$2,800" },
	{ name: "Riverside Cafe", invoices: "2", revenue: "$2,450" },
];

export default function RevenueTab() {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Revenue", value: "$12,650" },
				{ label: "Outstanding Revenue", value: "$2,850" },
				{ label: "Average Invoice Value", value: "$1,405.56" },
			]} />
			<div className="grid gap-4 lg:grid-cols-2">
				<ReportTrendChart title="Revenue Over Time" data={revenueTrend} money />
				<ReportDonutChart title="Revenue by Service" data={revenueByService} total="$12,650" totalLabel="Total revenue" />
			</div>
			<Card>
				<CardHeader><CardTitle>Revenue by Client</CardTitle></CardHeader>
				<CardContent>
					<Table aria-label="Revenue by client">
						<TableHeader><TableRow><TableHead>Client</TableHead><TableHead>Invoices</TableHead><TableHead>Revenue</TableHead></TableRow></TableHeader>
						<TableBody>{clients.map((client) => <TableRow key={client.name}><TableCell>{client.name}</TableCell><TableCell>{client.invoices}</TableCell><TableCell>{client.revenue}</TableCell></TableRow>)}</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
}
