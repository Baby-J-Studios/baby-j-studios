import Image from "next/image";
import Link from "next/link";
import { ArrowRight, SendHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";
import ScrollScene from "@/components/utils/ScrollScene";
import ServiceStack from "@/components/utils/serviceStack";
import BabyJCredits from "@/components/utils/BabyJCredits";
import SkillsMarquee from "@/components/utils/SkillsMarquee";

const services = [
	{
		title: "Custom Websites",
		description:
			"Responsive, accessible websites built around your needs and brand.",
	},
	{
		title: "Web Applications",
		description:
			"Interactive applications with functionality beyond a traditional website.",
	},
	{
		title: "Frontend Development",
		description:
			"Building and improving user interfaces with modern web technologies.",
	},
	{
		title: "API Integration",
		description:
			"Connecting applications with external services and backend systems.",
	},
	{
		title: "Existing Projects",
		description:
			"Improving, updating, and maintaining existing web applications.",
	},
];

const skills = [
	"JavaScript",
	"TypeScript",
	"React",
	"Next.js",
	"HTML",
	"CSS",
	"Tailwind CSS",
	"Python",
	"FastAPI",
	"Databases",
	"APIs",
];

const aboutStudio = [
	"Baby J Studios is an independent software development studio focused on creating custom websites and web applications that are practical, reliable, and built with care.",
	"Good software starts with understanding the problem you're trying to solve.",
	"We believe in writing code we understand, making thoughtful technical decisions, and being honest about what we can deliver.",
];

const aboutMe = [
	"I'm Alex, the developer behind Baby J Studios.",
	"My background is in mathematics and statistics, but my career led me into software development, where I've worked on web applications, user interfaces, and backend integrations.",
	"I enjoy taking an idea, figuring out how the pieces fit together, and turning it into something people can actually use.",
	"I started Baby J Studios to focus on building useful software, solving problems, and working directly with the people who need something made.",
];

const philosophy = [
	"No black boxes.",
	"No shortcuts.",
	"No BS.",
];

const aboutBabyJ = {
	name: "Jimin",
	nickname: "Baby J",
	title: "Chief Supervising Officer",
	image: "/images/Baby_J.png",
	description: [
		"Baby J Studios is named after my cat, Jimin, affectionately known as Baby J.",
		"She's the inspiration behind our name and mascot, and a very dedicated supervisor of day-to-day operations.",
		"Her technical contributions are limited, but her enthusiasm is appreciated.",
	],
};





export default function AboutPage() {
	return (
		<main>
			<ScrollScene>
				<h1 className="text-5xl font-bold md:text-8xl">
					Behind every line of code.
				</h1>

				<p className="mt-4 text-3xl text-blush-pink md:text-6xl">
					There&apos;s a human.
				</p>
			</ScrollScene>

			<ScrollScene>
				<h2 className="text-5xl font-bold md:text-8xl">
					Built with intention.
				</h2>

				<p className="mt-4 text-3xl text-logo-blue md:text-6xl">
					Not generated.
				</p>

				<p className="mt-6 text-lg">
					No black boxes. No shortcuts. No BS.
				</p>
			</ScrollScene>

			<ScrollScene>
				<h2 className="text-5xl font-bold md:text-8xl">
					Hi, I&apos;m Alex.
				</h2>

				<p className="mt-6 max-w-2xl text-xl text-muted-foreground">
					Mathematics. Statistics. Software development.
				</p>
			</ScrollScene>

			<ServiceStack services={services} />
			<BabyJCredits />
			<ScrollScene>
				<h2> Tech we Work With</h2>
				<SkillsMarquee skills={skills} />
			</ScrollScene>

		</main>
	);
}