import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportMetrics from "./ReportMetrics";
import { ReportDonutChart, ReportTrendChart } from "./ReportCharts";
import type { ReportData } from "./report-calculations";

export default function ProjectsTab({ data }: { data: ReportData }) {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Projects", value: String(data.projects.length) },
				{ label: "Active Projects", value: String(data.projects.filter((project) => project.status === "Active").length) },
				{ label: "Completed Projects", value: String(data.projects.filter((project) => project.status === "Completed").length) },
			]} />
			<div className="grid gap-4 lg:grid-cols-2">
				<ReportDonutChart title="Projects by Status" data={data.statusData} total={String(data.projects.length)} totalLabel="Projects" />
				<ReportTrendChart title="Projects Over Time" data={data.projectTrend} />
			</div>
			<Card>
				<CardHeader><CardTitle>Project Summary</CardTitle></CardHeader>
				<CardContent>
					<Table aria-label="Project summary">
						<TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Client</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
						<TableBody>
							{data.projects.length === 0 && <TableRow><TableCell colSpan={3} className="text-center text-muted-foreground">No records for this date range.</TableCell></TableRow>}
							{data.projects.map((project) => <TableRow key={project.name}><TableCell>{project.name}</TableCell><TableCell>{project.client}</TableCell><TableCell><Badge variant="secondary">{project.status}</Badge></TableCell></TableRow>)}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
}
