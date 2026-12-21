export type ClientStatus = "Active" | "Inactive" | "On Hold" | "Former";

export type ClientProject = {
	name: string;
	status: "In Progress" | "Completed";
};

export type ClientRecord = {
	id: number;
	name: string;
	contactName: string;
	email: string;
	service: string;
	location: string;
	totalValue: number;
	status: ClientStatus;
	projects: ClientProject[];
	latestNote: string;
};

export type NewClientDetails = Pick<
	ClientRecord,
	"name" | "contactName" | "email" | "service"
>;

export const initialClients: ClientRecord[] = [
	{
		id: 1,
		name: "Bloom Creative",
		contactName: "Jane Smith",
		email: "jane@bloomcreative.com",
		service: "Design & Marketing Agency",
		location: "Indianapolis, IN",
		totalValue: 2500,
		status: "Active",
		projects: [
			{ name: "Website Redesign", status: "In Progress" },
			{ name: "Brand Assets", status: "Completed" },
		],
		latestNote:
			"Dec 1, 2026 — Homepage approved. Client requested softer colors on the contact page.",
	},
	{
		id: 2,
		name: "Willow Bakery",
		contactName: "Mark Rivera",
		email: "mark@willowbakery.com",
		service: "Bakery",
		location: "Carmel, IN",
		totalValue: 3200,
		status: "Active",
		projects: [{ name: "Online Ordering", status: "In Progress" }],
		latestNote: "Nov 28, 2026 — Reviewing menu photos before launch.",
	},
	{
		id: 3,
		name: "Studio North",
		contactName: "Ella Kim",
		email: "ella@studionorth.co",
		service: "Interior Design",
		location: "Fishers, IN",
		totalValue: 1800,
		status: "Former",
		projects: [{ name: "Portfolio Website", status: "Completed" }],
		latestNote: "Nov 14, 2026 — Final files delivered and project wrapped up.",
	},
	{
		id: 4,
		name: "Evergreen Studio",
		contactName: "Avery Brooks",
		email: "avery@evergreenstudio.com",
		service: "Wellness Studio",
		location: "Westfield, IN",
		totalValue: 1400,
		status: "On Hold",
		projects: [],
		latestNote: "Dec 3, 2026 — Client paused work until next quarter.",
	},
	{
		id: 5,
		name: "Maple & Main",
		contactName: "Jordan Lee",
		email: "jordan@mapleandmain.co",
		service: "Retail",
		location: "Noblesville, IN",
		totalValue: 900,
		status: "Inactive",
		projects: [{ name: "Seasonal Campaign", status: "Completed" }],
		latestNote: "Oct 19, 2026 — No current work planned.",
	},
];
