import ReportMetrics from "./ReportMetrics";
import { ReportDonutChart, ReportTrendChart } from "./ReportCharts";
import { revenueByService, revenueTrend } from "./reports-data";

export default function OverviewTab() {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Revenue", value: "$12,650", comparison: "+24%" },
				{ label: "Projects", value: "6", comparison: "+2" },
				{ label: "New Clients", value: "4", comparison: "+33%" },
				{ label: "Commissions Paid", value: "$1,200" },
			]} />
			<div className="grid gap-4 lg:grid-cols-2">
				<ReportTrendChart title="Revenue Trend" data={revenueTrend} money />
				<ReportDonutChart title="Revenue by Service" data={revenueByService} total="$12,650" totalLabel="Total revenue" />
			</div>
		</div>
	);
}
