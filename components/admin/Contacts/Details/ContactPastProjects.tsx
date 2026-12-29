import Link from "next/link";
import { projects } from "@/components/admin/Projects/projects-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const exampleProjects = projects.filter((project) =>
	project.id === "website-redesign" || project.id === "brand-identity"
);

export default function ContactPastProjects() {
	return (
		<div className="grid gap-4 md:grid-cols-2">
			{exampleProjects.map((project) => (
				<Card key={project.id}>
					<CardHeader>
						<CardTitle>
							<Link href={`/admin/projects/${project.id}`} className="hover:underline">
								{project.name}
							</Link>
						</CardTitle>
						<p className="text-sm text-muted-foreground">{project.client}</p>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex items-center justify-between gap-4">
							<span>Status</span>
							<Badge variant={project.status === "In Progress" ? "default" : "secondary"}>{project.status}</Badge>
						</div>
						<div className="space-y-2">
							<div className="flex justify-between gap-4">
								<span>Progress</span>
								<span>{project.progress}%</span>
							</div>
							<Progress value={project.progress} aria-label={`${project.name} progress`} />
						</div>
						<div className="flex justify-between gap-4">
							<span>Due date</span>
							<span>{project.dueDate}</span>
						</div>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
