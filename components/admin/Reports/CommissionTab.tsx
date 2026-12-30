import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportMetrics from "./ReportMetrics";
import { ReportTrendChart } from "./ReportCharts";
import { currency, type ReportData } from "./report-calculations";

export default function CommissionTab({ data }: { data: ReportData }) {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Commissions", value: currency.format(data.commissionTotal) },
				{ label: "Paid Commissions", value: currency.format(data.paidCommissions) },
				{ label: "Pending Commissions", value: currency.format(data.pendingCommissions) },
			]} />
			<ReportTrendChart title="Commissions Over Time" data={data.commissionTrend} money />
			<Card>
				<CardHeader><CardTitle>Commission Summary</CardTitle></CardHeader>
				<CardContent>
					<Table aria-label="Commission summary">
						<TableHeader><TableRow><TableHead>Recipient</TableHead><TableHead>Project</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
						<TableBody>
							{data.commissions.length === 0 && <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground">No records for this date range.</TableCell></TableRow>}
							{data.commissions.map((commission) => <TableRow key={commission.recipient}><TableCell>{commission.recipient}</TableCell><TableCell>{commission.project}</TableCell><TableCell>{currency.format(commission.amount)}</TableCell><TableCell><Badge variant="secondary">{commission.status}</Badge></TableCell></TableRow>)}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
}
