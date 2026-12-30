import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportMetrics from "./ReportMetrics";
import { ReportTrendChart } from "./ReportCharts";

const commissionTrend = [
	{ label: "Oct 2026", value: 300 },
	{ label: "Nov 2026", value: 500 },
	{ label: "Dec 2026", value: 800 },
];

const commissions = [
	{ recipient: "Alex Morgan", project: "Website Redesign", amount: "$800", status: "Paid" },
	{ recipient: "Jordan Lee", project: "Brand Design", amount: "$400", status: "Paid" },
	{ recipient: "Taylor Reed", project: "Online Store", amount: "$400", status: "Pending" },
];

export default function CommissionTab() {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Commissions", value: "$1,600" },
				{ label: "Paid Commissions", value: "$1,200" },
				{ label: "Pending Commissions", value: "$400" },
			]} />
			<ReportTrendChart title="Commissions Over Time" data={commissionTrend} money />
			<Card>
				<CardHeader><CardTitle>Commission Summary</CardTitle></CardHeader>
				<CardContent>
					<Table aria-label="Commission summary">
						<TableHeader><TableRow><TableHead>Recipient</TableHead><TableHead>Project</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
						<TableBody>{commissions.map((commission) => <TableRow key={commission.recipient}><TableCell>{commission.recipient}</TableCell><TableCell>{commission.project}</TableCell><TableCell>{commission.amount}</TableCell><TableCell><Badge variant="secondary">{commission.status}</Badge></TableCell></TableRow>)}</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
}
