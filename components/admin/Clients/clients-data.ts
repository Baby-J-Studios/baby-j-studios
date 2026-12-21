export type ClientStatus = "Active" | "Inactive" | "On Hold" | "Former";

export type ClientProject = {
	name: string;
	status: "In Progress" | "Completed";
};

export type ClientInvoice = {
	number: string;
	title: string;
	amount: number;
	status: "Paid" | "Outstanding" | "Overdue";
	dueDate: string;
};

export type ClientContact = {
	name: string;
	email: string;
	role: string;
};

export type ClientNextAction = {
	description: string;
	dueDate: string;
};

export type ClientRecord = {
	id: number;
	name: string;
	contactName: string;
	email: string;
	website: string;
	service: string;
	location: string;
	totalValue: number;
	activeProjectCount: number;
	status: ClientStatus;
	clientSince: string;
	projects: ClientProject[];
	notes: string[];
	latestNote: string;
	invoices: ClientInvoice[];
	contacts: ClientContact[];
	outstandingBalance: number;
	lastActivity: string;
	nextAction: ClientNextAction | null;
};

export const initialClients: ClientRecord[] = [
	{
		id: 1,
		name: "Bloom Creative",
		contactName: "Jane Smith",
		email: "jane@bloomcreative.com",
		website: "bloomcreative.com",
		service: "Design & Marketing Agency",
		location: "Indianapolis, IN",
		totalValue: 5700,
		activeProjectCount: 1,
		status: "Active",
		clientSince: "Nov 28, 2026",
		projects: [
			{ name: "Website Redesign", status: "In Progress" },
			{ name: "Brand Assets", status: "Completed" },
		],
		notes: [
			"Dec 15, 2026 — Send updated homepage revisions by Dec 18.",
			"Dec 8, 2026 — Client approved the updated brand direction.",
			"Dec 1, 2026 — Homepage approved; soften colors on the contact page.",
			"Nov 30, 2026 — Shared draft brand assets for review.",
			"Nov 28, 2026 — Project kickoff and goals confirmed.",
		],
		latestNote:
			"Dec 1, 2026 — Homepage approved. Client requested softer colors on the contact page.",
		invoices: [
			{
				number: "INV-1042",
				title: "Homepage revision",
				amount: 1250,
				status: "Outstanding",
				dueDate: "Dec 22, 2026",
			},
			{
				number: "INV-1031",
				title: "Brand assets",
				amount: 2200,
				status: "Paid",
				dueDate: "Dec 5, 2026",
			},
		],
		contacts: [
			{ name: "Jane Smith", email: "jane@bloomcreative.com", role: "Primary Contact" },
		],
		outstandingBalance: 1250,
		lastActivity: "Dec 15, 2026",
		nextAction: {
			description: "Send updated homepage revisions",
			dueDate: "Dec 18, 2026",
		},
	},
	{
		id: 2,
		name: "Willow Bakery",
		contactName: "Mark Rivera",
		email: "mark@willowbakery.com",
		website: "willowbakery.com",
		service: "Bakery",
		location: "Carmel, IN",
		totalValue: 3200,
		activeProjectCount: 1,
		status: "Active",
		clientSince: "Oct 10, 2026",
		projects: [{ name: "Online Ordering", status: "In Progress" }],
		notes: [
			"Nov 28, 2026 — Reviewing menu photos before launch.",
			"Nov 20, 2026 — Menu and pickup flow approved.",
		],
		latestNote: "Nov 28, 2026 — Reviewing menu photos before launch.",
		invoices: [
			{
				number: "INV-1038",
				title: "Online ordering setup",
				amount: 1600,
				status: "Paid",
				dueDate: "Nov 30, 2026",
			},
		],
		contacts: [
			{ name: "Mark Rivera", email: "mark@willowbakery.com", role: "Primary Contact" },
		],
		outstandingBalance: 0,
		lastActivity: "Nov 28, 2026",
		nextAction: {
			description: "Review final menu photos",
			dueDate: "Dec 23, 2026",
		},
	},
	{
		id: 3,
		name: "Studio North",
		contactName: "Ella Kim",
		email: "ella@studionorth.co",
		website: "studionorth.co",
		service: "Interior Design",
		location: "Fishers, IN",
		totalValue: 1800,
		activeProjectCount: 0,
		status: "Former",
		clientSince: "Jun 2, 2026",
		projects: [{ name: "Portfolio Website", status: "Completed" }],
		notes: ["Nov 14, 2026 — Final files delivered and project wrapped up."],
		latestNote: "Nov 14, 2026 — Final files delivered and project wrapped up.",
		invoices: [
			{
				number: "INV-0992",
				title: "Portfolio website",
				amount: 1800,
				status: "Paid",
				dueDate: "Nov 10, 2026",
			},
		],
		contacts: [
			{ name: "Ella Kim", email: "ella@studionorth.co", role: "Primary Contact" },
		],
		outstandingBalance: 0,
		lastActivity: "Nov 14, 2026",
		nextAction: null,
	},
	{
		id: 4,
		name: "Evergreen Studio",
		contactName: "Avery Brooks",
		email: "avery@evergreenstudio.com",
		website: "evergreenstudio.com",
		service: "Wellness Studio",
		location: "Westfield, IN",
		totalValue: 1400,
		activeProjectCount: 0,
		status: "On Hold",
		clientSince: "Sep 18, 2026",
		projects: [],
		notes: ["Dec 3, 2026 — Client paused work until next quarter."],
		latestNote: "Dec 3, 2026 — Client paused work until next quarter.",
		invoices: [],
		contacts: [
			{
				name: "Avery Brooks",
				email: "avery@evergreenstudio.com",
				role: "Primary Contact",
			},
		],
		outstandingBalance: 0,
		lastActivity: "Dec 3, 2026",
		nextAction: {
			description: "Check in about restarting work",
			dueDate: "Jan 8, 2027",
		},
	},
	{
		id: 5,
		name: "Maple & Main",
		contactName: "Jordan Lee",
		email: "jordan@mapleandmain.co",
		website: "mapleandmain.co",
		service: "Retail",
		location: "Noblesville, IN",
		totalValue: 900,
		activeProjectCount: 0,
		status: "Inactive",
		clientSince: "Jul 7, 2026",
		projects: [{ name: "Seasonal Campaign", status: "Completed" }],
		notes: ["Oct 19, 2026 — No current work planned."],
		latestNote: "Oct 19, 2026 — No current work planned.",
		invoices: [
			{
				number: "INV-0954",
				title: "Seasonal campaign",
				amount: 900,
				status: "Paid",
				dueDate: "Oct 15, 2026",
			},
		],
		contacts: [
			{
				name: "Jordan Lee",
				email: "jordan@mapleandmain.co",
				role: "Primary Contact",
			},
		],
		outstandingBalance: 0,
		lastActivity: "Oct 19, 2026",
		nextAction: null,
	},
];
