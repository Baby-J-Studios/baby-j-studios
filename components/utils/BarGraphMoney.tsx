import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";

type BarGraphProps = {
    data: { month: string; revenue: number }[]
    chartConfig: ChartConfig
	currency: Intl.NumberFormat
};

export default function BarGraphMoney({ data , chartConfig, currency }: BarGraphProps) {
    return (
        <div className="overflow-x-auto">
				<ChartContainer config={chartConfig} className="h-64 min-w-[30rem] w-full">
					<BarChart data={data}>
						<CartesianGrid vertical={false} />
						<XAxis dataKey="month" tickLine={false} axisLine={false} interval={0} />
						<YAxis
							tickLine={false}
							axisLine={false}
							tickFormatter={(value: number) => currency.format(value)}
						/>
						<Bar dataKey="revenue" name="Revenue" fill="var(--color-revenue)" radius={4} />
					</BarChart>
				</ChartContainer>
			</div>
    );
}