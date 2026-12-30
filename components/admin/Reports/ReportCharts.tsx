import { Area, AreaChart, Bar, BarChart, CartesianGrid, Pie, PieChart, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const chartConfig = {
	value: { label: "Total", color: "var(--chart-1)" },
} satisfies ChartConfig;

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

type ChartPoint = { label: string; value: number };
type DonutPoint = ChartPoint & { fill: string; detail: string };

function ChartEmptyState() {
	return <p className="flex h-64 items-center justify-center text-center text-sm text-muted-foreground" role="status">No data available for this date range.</p>;
}

export function ReportTrendChart({ title, data, money = false }: { title: string; data: ChartPoint[]; money?: boolean }) {
	return (
		<Card>
			<CardHeader><CardTitle>{title}</CardTitle></CardHeader>
			<CardContent>
				{data.length === 0 ? <ChartEmptyState /> : <ChartContainer config={chartConfig} className="h-64 w-full" aria-label={title}>
					<AreaChart accessibilityLayer data={data} margin={{ left: 0, right: 12 }}>
						<CartesianGrid vertical={false} />
						<XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
						<YAxis width={money ? 68 : 32} allowDecimals={money} tickLine={false} axisLine={false} tickFormatter={(value: number) => money ? currency.format(value) : String(value)} />
						<ChartTooltip content={<ChartTooltipContent formatter={money ? (value, name) => <span>{name}: {typeof value === "number" ? currency.format(value) : value}</span> : undefined} />} />
						<Area dataKey="value" name="Total" type="monotone" stroke="var(--color-value)" fill="var(--color-value)" fillOpacity={0.2} strokeWidth={2} dot />
					</AreaChart>
				</ChartContainer>}
			</CardContent>
		</Card>
	);
}

export function ReportDonutChart({ title, data, total, totalLabel, money = false }: { title: string; data: DonutPoint[]; total: string; totalLabel: string; money?: boolean }) {
	return (
		<Card>
			<CardHeader><CardTitle>{title}</CardTitle></CardHeader>
			<CardContent className="flex flex-wrap items-center justify-center gap-4">
				{!data.some((item) => item.value > 0) ? <ChartEmptyState /> : <>
				<div className="relative w-48 shrink-0">
					<ChartContainer config={chartConfig} className="aspect-square w-full" aria-label={title}>
						<PieChart accessibilityLayer>
							<ChartTooltip content={<ChartTooltipContent nameKey="label" hideLabel formatter={money ? (value, name) => <span>{name}: {typeof value === "number" ? currency.format(value) : value}</span> : undefined} />} />
							<Pie data={data} dataKey="value" nameKey="label" innerRadius="62%" outerRadius="90%" strokeWidth={2} />
						</PieChart>
					</ChartContainer>
					<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
						<span className="text-xl font-bold">{total}</span>
						<span className="text-xs text-muted-foreground">{totalLabel}</span>
					</div>
				</div>
				<ul className="min-w-36 flex-1 space-y-3">
					{data.map((item) => (
						<li key={item.label} className="flex items-center gap-2 text-sm">
							<span className="size-3 shrink-0 rounded-sm" style={{ backgroundColor: item.fill }} aria-hidden="true" />
							<span className="flex-1">{item.label}</span>
							<span className="font-medium">{item.detail}</span>
						</li>
					))}
				</ul>
				</>}
			</CardContent>
		</Card>
	);
}

export function ReportBarChart({ title, data }: { title: string; data: ChartPoint[] }) {
	return (
		<Card>
			<CardHeader><CardTitle>{title}</CardTitle></CardHeader>
			<CardContent>
				{!data.some((item) => item.value > 0) ? <ChartEmptyState /> : <ChartContainer config={chartConfig} className="h-64 w-full" aria-label={title}>
					<BarChart accessibilityLayer data={data} margin={{ left: 0, right: 12 }}>
						<CartesianGrid vertical={false} />
						<XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
						<YAxis width={68} tickLine={false} axisLine={false} tickFormatter={(value: number) => currency.format(value)} />
						<ChartTooltip content={<ChartTooltipContent formatter={(value, name) => <span>{name}: {typeof value === "number" ? currency.format(value) : value}</span>} />} />
						<Bar dataKey="value" name="Revenue" fill="var(--color-value)" radius={4} />
					</BarChart>
				</ChartContainer>}
			</CardContent>
		</Card>
	);
}
