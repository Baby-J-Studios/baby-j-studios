import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportMetrics from "./ReportMetrics";
import { ReportDonutChart, ReportTrendChart } from "./ReportCharts";
import { currency, preciseCurrency, type ReportData } from "./report-calculations";

export default function RevenueTab({ data }: { data: ReportData }) {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Revenue", value: currency.format(data.revenue) },
				{ label: "Outstanding Revenue", value: currency.format(data.outstanding) },
				{ label: "Average Invoice Value", value: preciseCurrency.format(data.averageInvoice) },
			]} />
			<div className="grid gap-4 lg:grid-cols-2">
				<ReportTrendChart title="Revenue Over Time" data={data.revenueTrend} money />
				<ReportDonutChart title="Revenue by Service" data={data.serviceData} total={currency.format(data.revenue)} totalLabel="Total revenue" money />
			</div>
			<Card>
				<CardHeader><CardTitle>Revenue by Client</CardTitle></CardHeader>
				<CardContent>
					<Table aria-label="Revenue by client">
						<TableHeader><TableRow><TableHead>Client</TableHead><TableHead>Invoices</TableHead><TableHead>Revenue</TableHead></TableRow></TableHeader>
						<TableBody>
							{data.revenueByClient.length === 0 && <TableRow><TableCell colSpan={3} className="text-center text-muted-foreground">No records for this date range.</TableCell></TableRow>}
							{data.revenueByClient.map((client) => <TableRow key={client.name}><TableCell>{client.name}</TableCell><TableCell>{client.invoices}</TableCell><TableCell>{currency.format(client.revenue)}</TableCell></TableRow>)}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
}
