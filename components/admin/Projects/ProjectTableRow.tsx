"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Ellipsis} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { TableCell, TableRow } from "@/components/ui/table";
import type { Project } from "./projects-data";

export default function ProjectTableRow({
	project,
	defaultExpanded,
}: {
	project: Project;
	defaultExpanded: boolean;
}) {
	const [isExpanded, setIsExpanded] = useState(defaultExpanded);
	const [todaysDate] = useState(() => new Date());
	const [milestones, setMilestones] = useState(project.milestones);

	const isOverdue = project.dueDate && new Date(project.dueDate) < todaysDate;

	function onToggleProject() {
		setIsExpanded((current) => !current);
	}

	function onMilestoneCheckedChange(name: string, checked: boolean) {
		setMilestones((current) =>
			current.map((milestone) =>
				milestone.name === name
					? { ...milestone, completed: checked }
					: milestone
			)
		);
	}

	return (
		<>
			<TableRow>
				<TableCell>
					<button
						type="button"
						className="rounded text-muted-foreground hover:text-foreground"
						aria-label={`${isExpanded ? "Collapse" : "Expand"} ${project.name} details`}
						aria-expanded={isExpanded}
						aria-controls={isExpanded ? `${project.id}-details` : undefined}
						onClick={onToggleProject}
					>
						{isExpanded ? <ChevronDown className="size-4" aria-hidden="true" /> : <ChevronRight className="size-4" aria-hidden="true" />}
					</button>
				</TableCell>
				<TableCell className="font-medium">
					<Link href={`/admin/projects/${project.id}`} className="hover:underline">{project.name}</Link>
				</TableCell>
				<TableCell>{project.client}</TableCell>
				<TableCell>
					<div className="flex items-center gap-2">
						<Progress value={project.progress} aria-label={`${project.name} progress`} className="w-24" />
						<span className="text-xs tabular-nums">{project.progress}%</span>
					</div>
				</TableCell>
				<TableCell className={isOverdue && project.status !== "Completed" ? "text-destructive" : ""}>{project.dueDate}</TableCell>
				<TableCell>
					<Badge variant={project.status === "In Progress" ? "default" : "secondary"}>
						{project.status}
					</Badge>
				</TableCell>
				<TableCell>
					<Button type="button" variant="ghost" size="icon-sm" aria-label={`${project.name} actions`} aria-disabled="true">
						<Ellipsis aria-hidden="true" />
					</Button>
				</TableCell>
			</TableRow>
			{isExpanded && (
				<TableRow id={`${project.id}-details`} className="hover:bg-transparent">
					<TableCell colSpan={7} className="p-0 whitespace-normal">
						<div className="grid gap-5 bg-muted/30 p-5 sm:grid-cols-2">
							<section>
								<h2 className="mb-2 font-semibold">Requirements</h2>
								<ul className="list-disc space-y-1 pl-5 text-muted-foreground">
									{project.requirements.map((requirement) => (
										<li key={requirement}>{requirement}</li>
									))}
								</ul>
							</section>
							<section className="sm:border-l sm:pl-5">
								<h2 className="mb-2 font-semibold">
									Milestones ({milestones.filter((milestone) => milestone.completed).length} of {milestones.length})
								</h2>
								<ul className="space-y-2">
									{milestones.map((milestone) => (
										<li key={milestone.name} className="flex items-center gap-2">
											<Checkbox
												checked={milestone.completed}
												aria-label={milestone.name}
												onCheckedChange={(checked) =>
													onMilestoneCheckedChange(milestone.name, checked === true)
												}
											/>
											<span>{milestone.name}</span>
										</li>
									))}
								</ul>
							</section>
						</div>
					</TableCell>
				</TableRow>
			)}
		</>
	);
}
