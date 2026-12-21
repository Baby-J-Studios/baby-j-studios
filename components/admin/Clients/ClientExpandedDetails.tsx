import { Mail } from "lucide-react";
import type { ClientRecord } from "./clients-data";

export default function ClientExpandedDetails({
	client,
}: {
	client: ClientRecord;
}) {
	const activeProjects = client.projects.filter(
		(project) => project.status === "In Progress",
	);

	return (
		<div className="grid gap-3 bg-muted/30 p-3 sm:grid-cols-2 xl:grid-cols-3">
			<section className="rounded-lg border bg-card p-3">
				<h3 className="font-semibold">Contact Information</h3>
				<p className="mt-3 font-medium">{client.contactName}</p>
				<a
					href={`mailto:${client.email}`}
					className="mt-2 flex items-center gap-2 break-all text-sm text-muted-foreground hover:text-foreground"
				>
					<Mail className="size-4 shrink-0" aria-hidden="true" />
					{client.email}
				</a>
				<p className="mt-2 text-sm text-muted-foreground">{client.service}</p>
				<p className="mt-1 text-sm text-muted-foreground">{client.location}</p>
			</section>

			<section className="rounded-lg border bg-card p-3">
				<h3 className="font-semibold">Notes (Latest)</h3>
				<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
					{client.latestNote}
				</p>
			</section>

			<section className="rounded-lg border bg-card p-3 sm:col-span-2 xl:col-span-1">
				<h3 className="font-semibold">Project History</h3>
				{client.projects.length > 0 ? (
					<ul className="mt-3 space-y-2">
						{client.projects.map((project) => (
							<li
								key={project.name}
								className="flex items-center justify-between gap-2 text-sm"
							>
								<span>{project.name}</span>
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
						))}
					</ul>
				) : (
					<p className="mt-3 text-sm text-muted-foreground">
						No projects yet.
					</p>
				)}
				<p className="mt-3 border-t pt-2 text-xs text-muted-foreground">
					{activeProjects.length} active{" "}
					{activeProjects.length === 1 ? "project" : "projects"}
				</p>
			</section>
		</div>
	);
}
