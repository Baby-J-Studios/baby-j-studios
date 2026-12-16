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

export default function ServicesPage() {
	return (
		<main className="mx-auto w-full max-w-6xl px-6 py-12">
			<h1 className="text-4xl font-bold">Services</h1>
			<p className="mt-4 max-w-2xl text-lg text-muted-foreground">
				Thoughtful software and web development tailored to your project.
			</p>
			<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{services.map((service) => (
					<article
						key={service.title}
						className="rounded-xl border bg-card p-6 text-card-foreground"
					>
						<h2 className="text-xl font-semibold">{service.title}</h2>
						<p className="mt-3 text-muted-foreground">{service.description}</p>
					</article>
				))}
			</div>
		</main>
	);
}
