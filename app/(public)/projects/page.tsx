import ProjectsCard from "@/components/projects/projectsCard";
import projects from "../_data/projects.json";
import { Card } from "@/components/ui/card";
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
			
			<div className="">
				<section className="
					relative flex flex-col items-center
					justify-center gap-6 px-6 py-16 md:py-24

					before:absolute before:top-0 before:left-0
					before:h-16 before:w-24
					before:bg-[linear-gradient(to_right,var(--color-marigold),transparent),linear-gradient(to_bottom,var(--color-marigold),transparent)]
					before:bg-size-[100%_2px,2px_100%]
					before:bg-no-repeat
					before:pointer-events-none

					after:absolute after:bottom-0 after:right-0
					after:h-16 after:w-24
					after:bg-[linear-gradient(to_left,var(--color-marigold),transparent),linear-gradient(to_top,var(--color-marigold),transparent)]
					after:bg-size-[100%_2px,2px_100%]
					after:bg-position-[bottom_right]
					after:bg-no-repeat
					after:pointer-events-none
				">
					<h2 className="text-center text-3xl md:text-4xl font-semibold">
						Interested in collaborating?
					</h2>
					<p className="text-muted-foreground text-center text-lg">
						Let&apos;s work together to bring your ideas to life.
					</p>
					<Link
						href="/contact"
						className="
					rounded-lg px-7 py-3
							bg-linear-to-r
							from-blush-pink/70
							via-logo-blue/70
							to-blush-pink/70
							bg-size-[200%_100%]
							bg-left
							hover:bg-right
							active:bg-right
							transition-[background-position]
							duration-500
							ease-in-out
					motion-reduce:transition-none
					flex
					items-center gap-2
				"
					>
						<span>Contact Us</span>
						<SendHorizontal aria-hidden="true" className="size-4" />
					</Link>
				</section>
			</div>
			
		</div>
	)
}