import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportMetrics({ metrics }: { metrics: { label: string; value: string; comparison?: string }[] }) {
	return (
		<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
			{metrics.map((metric) => (
				<Card key={metric.label}>
					<CardHeader><CardTitle className="text-sm">{metric.label}</CardTitle></CardHeader>
					<CardContent className="flex flex-wrap items-center gap-3">
						<span className="text-2xl font-bold">{metric.value}</span>
						{metric.comparison && <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${metric.comparison.startsWith("-") ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`} title="Compared with the previous month">{metric.comparison}</span>}
					</CardContent>
				</Card>
			))}
		</div>
	);
}
