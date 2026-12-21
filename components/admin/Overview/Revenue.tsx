"use client";


import BarGraphMoney from "@/components/utils/BarGraphMoney";
import { Card, CardTitle } from "@/components/ui/card";
import type { ChartConfig } from "@/components/ui/chart";


const revenueData = [
	{ month: "Jan", revenue: 3200 },
	{ month: "Feb", revenue: 4100 },
	{ month: "Mar", revenue: 3700 },
	{ month: "Apr", revenue: 5200 },
	{ month: "May", revenue: 4800 },
	{ month: "Jun", revenue: 6100 },
	{ month: "Jul", revenue: 5700 },
	{ month: "Aug", revenue: 6800 },
	{ month: "Sep", revenue: 6300 },
	{ month: "Oct", revenue: 7400 },
	{ month: "Nov", revenue: 6900 },
	{ month: "Dec", revenue: 8200 },
];

const chartConfig = {
	revenue: {
		label: "Revenue",
		color: "var(--chart-1)",
	},
} satisfies ChartConfig;

const currency = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

export default function Revenue() {
	return (
		<Card className="bg-card p-4 rounded-lg">
			<CardTitle className="text-lg font-semibold">
				Revenue Overview
			</CardTitle>
			<p className="text-sm text-muted-foreground">Sample data · USD</p>
			<BarGraphMoney data={revenueData} chartConfig={chartConfig} currency={currency} />
		</Card>
	);
}