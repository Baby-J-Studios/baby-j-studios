import ReportMetrics from "./ReportMetrics";
import { ReportDonutChart, ReportTrendChart } from "./ReportCharts";
import { currency, type ReportData } from "./report-calculations";

export default function OverviewTab({ data }: { data: ReportData }) {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Revenue", value: currency.format(data.revenue), comparison: data.revenueComparison },
				{ label: "Projects", value: String(data.projects.length), comparison: data.projectComparison },
				{ label: "New Clients", value: String(data.clients.length), comparison: data.clientComparison },
				{ label: "Commissions Paid", value: currency.format(data.paidCommissions) },
			]} />
			<div className="grid gap-4 lg:grid-cols-2">
				<ReportTrendChart title="Revenue Trend" data={data.revenueTrend} money />
				<ReportDonutChart title="Revenue by Service" data={data.serviceData} total={currency.format(data.revenue)} totalLabel="Total revenue" money />
			</div>
		</div>
	);
}
