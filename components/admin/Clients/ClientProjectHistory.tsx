import type { ClientProject } from "./clients-data";

export default function ClientProjectHistory({
	projects,
	activeProjectCount,
}: {
	projects: ClientProject[];
	activeProjectCount: number;
}) {
	return (
		<section className="rounded-lg border bg-card p-3">
			<h3 className="font-semibold">Project History</h3>
			{projects.length > 0 ? (
				<ul className="mt-3 space-y-2">
					{projects.map(function renderProject(project) {
						return (
							<li
								key={project.name}
								className="flex items-center justify-between gap-2 text-sm"
							>
								<span className="font-medium">{project.name}</span>
								<span
									className={
										project.status === "In Progress"
											? "shrink-0 font-medium text-sky-700"
											: "shrink-0 font-medium text-emerald-700"
									}
								>
									{project.status}
								</span>
							</li>
						);
					})}
				</ul>
			) : (
				<p className="mt-3 text-sm text-muted-foreground">No projects yet.</p>
			)}
			<p className="mt-3 border-t pt-2 text-xs text-muted-foreground">
				{activeProjectCount} active{" "}
				{activeProjectCount === 1 ? "project" : "projects"}
			</p>
		</section>
	);
}
