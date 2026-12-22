export type ProjectStatus =
	| "Planned"
	| "In Progress"
	| "Awaiting Client"
	| "On Hold"
	| "Completed"
	| "Cancelled";

export type Project = {
	id: string;
	name: string;
	client: string;
	progress: number;
	dueDate: string;
	status: ProjectStatus;
	requirements: string[];
	milestones: { name: string; completed: boolean }[];
};

export const projects: Project[] = [
	{
		id: "website-redesign",
		name: "Website Redesign",
		client: "Bloom Creative",
		progress: 60,
		dueDate: "Dec 18, 2026",
		status: "In Progress",
		requirements: [
			"Modern website redesign",
			"Updated branding and content",
			"Contact form",
			"Mobile responsive layout",
		],
		milestones: [
			{ name: "Contract and deposit", completed: true },
			{ name: "Design approval", completed: true },
			{ name: "Homepage development", completed: true },
			{ name: "Remaining pages", completed: false },
			{ name: "Deployment and handoff", completed: false },
		],
	},
	{
		id: "ecommerce-website",
		name: "E-commerce Website",
		client: "Willow Bakery",
		progress: 20,
		dueDate: "Jan 10, 2027",
		status: "In Progress",
		requirements: [
			"Online product catalog",
			"Shopping cart and checkout",
			"Local pickup options",
			"Mobile responsive layout",
		],
		milestones: [
			{ name: "Project kickoff", completed: true },
			{ name: "Product catalog setup", completed: false },
			{ name: "Checkout integration", completed: false },
			{ name: "Testing and review", completed: false },
			{ name: "Launch", completed: false },
		],
	},
	{
		id: "marketing-website",
		name: "Marketing Website",
		client: "Maple & Pine Co.",
		progress: 0,
		dueDate: "Jan 15, 2027",
		status: "Planned",
		requirements: [
			"Service and company pages",
			"Project portfolio",
			"Contact form",
		],
		milestones: [
			{ name: "Project kickoff", completed: false },
			{ name: "Content and design approval", completed: false },
			{ name: "Website development", completed: false },
			{ name: "Launch", completed: false },
		],
	},
	{
		id: "brand-identity",
		name: "Brand Identity",
		client: "Northstar Fitness",
		progress: 100,
		dueDate: "Nov 30, 2026",
		status: "Completed",
		requirements: [
			"Logo and color palette",
			"Brand typography",
			"Social media assets",
			"Brand guidelines",
		],
		milestones: [
			{ name: "Discovery and research", completed: true },
			{ name: "Concept presentation", completed: true },
			{ name: "Final design approval", completed: true },
			{ name: "Asset delivery", completed: true },
		],
	},
];
