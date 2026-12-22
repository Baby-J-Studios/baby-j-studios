import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectsTable from "@/components/admin/Projects/ProjectsTable";
import ProjectsToolbar from "@/components/admin/Projects/ProjectsToolbar";
import ProjectsView from "@/components/admin/Projects/ProjectsView";
import { projects } from "@/components/admin/Projects/projects-data";

export default function ProjectsPage() {
	
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold">Projects</h1>
					<p className="text-muted-foreground">
						Track work, requirements, milestones, and deliverables.
					</p>
				</div>
				<Button type="button" aria-disabled="true">
					<Plus aria-hidden="true" />
					New Project
				</Button>
			</div>

			<ProjectsView projects={projects} />
		</div>
	);
}
