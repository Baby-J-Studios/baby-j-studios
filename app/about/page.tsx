import Link from "next/link";
import { ArrowRight} from "lucide-react";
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
				<div className="flex flex-col gap-4">
					<h2 className="text-5xl font-bold md:text-8xl"> Tech we Work With</h2>
					<p className="text-lg w-[80vw] text-muted-foreground">I work with a wide range of technologies, and my toolkit is always growing. Don't see what you're looking for? Just ask! I'm always open to exploring new tools and finding the right solution for your project.</p>
					<SkillsMarquee skills={skills} />
				</div>
			</ScrollScene>
			<ScrollScene>
				<p className="text-xl text-blush-pink italic">
					Your idea. My expertise.
				</p>

				<h2 className="mt-4 text-5xl font-bold md:text-8xl">
					Let's work together.
				</h2>

				<p className="mt-6 max-w-xl text-lg">
					Whether you have a fully planned project
					or just an idea, I'd love to hear what
					you have in mind.
				</p>

				<Link
				href="/contact"
				className="mt-8 flex items-center gap-3 rounded-full bg-logo-blue px-8 py-4 text-ink-navy"
				>
					Tell me about your project
				</Link>
			</ScrollScene>

		</main>
	);
}