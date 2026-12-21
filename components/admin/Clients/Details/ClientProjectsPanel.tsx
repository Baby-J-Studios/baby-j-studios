import type { ClientProject } from "../clients-data";

export default function ClientProjectsPanel({
	projects,
}: {
	projects: ClientProject[];
}) {
	return (
		<section className="rounded-xl border bg-card p-4">
			<h2 className="font-semibold">Projects</h2>
			{projects.length > 0 ? (
				<ul className="mt-4 divide-y">
					{projects.map((project) => (
						<li
							key={project.name}
							className="flex flex-wrap items-center justify-between gap-3 py-3"
						>
							<span className="font-medium">{project.name}</span>
							<span
								className={
									project.status === "In Progress"
										? "text-sm font-medium text-sky-700"
										: "text-sm font-medium text-emerald-700"
								}
							>
								{project.status}
							</span>
						</li>
					))}
				</ul>
			) : (
				<p className="mt-3 text-sm text-muted-foreground">
					No projects have been recorded for this client.
				</p>
			)}
		</section>
	);
}
