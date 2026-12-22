import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectsTable from "@/components/admin/Projects/ProjectsTable";
import ProjectsToolbar from "@/components/admin/Projects/ProjectsToolbar";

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

			{/* TODO: change these to be just divs instead of buttons   */}
			<div className="flex flex-wrap gap-2" aria-label="Project views">
				<Button type="button" variant="secondary" className="rounded-full bg-primary/10 text-primary" aria-disabled="true">
					All (4)
				</Button>
				<Button type="button" variant="secondary" className="rounded-full" aria-disabled="true">
					Active (2)
				</Button>
				<Button type="button" variant="secondary" className="rounded-full" aria-disabled="true">
					Upcoming (1)
				</Button>
				<Button type="button" variant="secondary" className="rounded-full" aria-disabled="true">
					Completed (1)
				</Button>
			</div>

			<ProjectsToolbar />
			<ProjectsTable />
		</div>
	);
}
