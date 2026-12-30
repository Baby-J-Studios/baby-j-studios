import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportMetrics from "./ReportMetrics";
import { ReportDonutChart, ReportTrendChart } from "./ReportCharts";

const statuses = [
	{ label: "Active", value: 3, detail: "3", fill: "var(--chart-1)" },
	{ label: "Completed", value: 2, detail: "2", fill: "var(--chart-2)" },
	{ label: "Planning", value: 1, detail: "1", fill: "var(--chart-3)" },
];

const projectTrend = [
	{ label: "Oct 2026", value: 1 },
	{ label: "Nov 2026", value: 2 },
	{ label: "Dec 2026", value: 3 },
];

const projects = [
	{ name: "Website Redesign", client: "Willow Bakery", status: "Active" },
	{ name: "Brand Design", client: "Bloom Creative", status: "Active" },
	{ name: "Monthly Maintenance", client: "Willow Bakery", status: "Active" },
	{ name: "Website Design", client: "Summit Fitness", status: "Completed" },
	{ name: "Logo Design", client: "Maple & Pine Co.", status: "Completed" },
	{ name: "Online Store", client: "Riverside Cafe", status: "Planning" },
];

export default function ProjectsTab() {
	return (
		<div className="space-y-4">
			<ReportMetrics metrics={[
				{ label: "Total Projects", value: "6" },
				{ label: "Active Projects", value: "3" },
				{ label: "Completed Projects", value: "2" },
			]} />
			<div className="grid gap-4 lg:grid-cols-2">
				<ReportDonutChart title="Projects by Status" data={statuses} total="6" totalLabel="Projects" />
				<ReportTrendChart title="Projects Over Time" data={projectTrend} />
			</div>
			<Card>
				<CardHeader><CardTitle>Project Summary</CardTitle></CardHeader>
				<CardContent>
					<Table aria-label="Project summary">
						<TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Client</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
						<TableBody>{projects.map((project) => <TableRow key={project.name}><TableCell>{project.name}</TableCell><TableCell>{project.client}</TableCell><TableCell><Badge variant="secondary">{project.status}</Badge></TableCell></TableRow>)}</TableBody>
					</Table>
				</CardContent>
			</Card>
		</div>
	);
}
