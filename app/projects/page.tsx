import ProjectsCard from "@/components/projects/projectsCard";
import projects from "../_data/projects.json";
import { Card, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { SendHorizontal } from "lucide-react";

export default function WorkPage() {
	return (
		<div className="mx-auto max-w-6xl px-6 py-12 flex flex-col gap-8">
			<h1 className="text-4xl font-bold">Professional Experience & Projects</h1>

			<div className="flex flex-col gap-4">
				<h2 className="text-2xl font-semibold">Professional Experience</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{projects.filter((project) => project.category === "professional").map((project) => (
						<ProjectsCard
							key={project.id}
							title={project.title}
							category="professional"
							role={project.role}
							description={project.description}
							contributions={project.contributions}
							technologies={project.technologies}
						/>
					))}
				</div>
			</div>
			<div className="flex flex-col gap-4">
				<h2 className="text-2xl font-semibold">Freelance Projects</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{projects.filter((project) => project.category === "freelance").map((project) => (
						<ProjectsCard
							key={project.id}
							title={project.title}
							category="freelance"
							role={project.role}
							description={project.description}
							contributions={project.contributions}
							technologies={project.technologies}
						/>
					))}
				</div>
			</div>
			<Card className="items-center gap-3 border-2 border-marigold bg-marigold-light/30 p-8 text-center">
				<p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
					Interested in collaborating?
				</p>
				<CardTitle className="text-3xl font-bold tracking-tight">Send us a message</CardTitle>
				<p className="leading-relaxed text-muted-foreground">
					Let&apos;s work together to bring your ideas to life.
				</p>
				<Link
					href="/contact"
					className="inline-flex w-fit items-center gap-2 rounded-full bg-marigold-light px-5 py-3 font-semibold text-ink-navy shadow-sm transition-colors hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
				>
					<span>Contact Us</span>
					<SendHorizontal aria-hidden="true" className="size-4" />
				</Link>
			</Card>
		</div>
	)
}