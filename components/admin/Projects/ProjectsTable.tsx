import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import ProjectTableRow from "./ProjectTableRow";
import type { Project } from "./projects-data";


export default function ProjectsTable({ projects }: { projects: Project[] }) {
	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm">
			<Table className="min-w-3xl">
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead className="w-10"><span className="sr-only">Expand project</span></TableHead>
						<TableHead>Project Name</TableHead>
						<TableHead>Client</TableHead>
						<TableHead>Progress</TableHead>
						<TableHead>Due Date</TableHead>
						<TableHead>Status</TableHead>
						<TableHead className="w-10"><span className="sr-only">Actions</span></TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{projects.map((project) => (
						<ProjectTableRow
							key={project.id}
							project={project}
							defaultExpanded={project.id === "website-redesign"}
						/>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
