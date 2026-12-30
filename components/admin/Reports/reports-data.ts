export const services = [
	{ label: "Websites", fill: "var(--chart-1)" },
	{ label: "Web Apps", fill: "var(--chart-2)" },
	{ label: "Maintenance", fill: "var(--chart-3)" },
	{ label: "Other", fill: "var(--chart-4)" },
] as const;

export const invoices = [
	{ client: "Willow Bakery", service: "Other", amount: 759, status: "Paid", date: "2026-10-04" },
	{ client: "Willow Bakery", service: "Maintenance", amount: 1518, status: "Paid", date: "2026-11-12" },
	{ client: "Willow Bakery", service: "Websites", amount: 1923, status: "Paid", date: "2026-12-02" },
	{ client: "Bloom Creative", service: "Web Apps", amount: 3036, status: "Paid", date: "2026-11-18" },
	{ client: "Bloom Creative", service: "Websites", amount: 164, status: "Paid", date: "2026-12-08" },
	{ client: "Summit Fitness", service: "Websites", amount: 1400, status: "Paid", date: "2026-10-15" },
	{ client: "Summit Fitness", service: "Websites", amount: 1400, status: "Paid", date: "2026-12-18" },
	{ client: "Riverside Cafe", service: "Websites", amount: 1225, status: "Paid", date: "2026-11-25" },
	{ client: "Riverside Cafe", service: "Websites", amount: 1225, status: "Paid", date: "2026-12-22" },
	{ client: "Willow Bakery", service: "Websites", amount: 1600, status: "Pending", date: "2026-12-12" },
	{ client: "Bloom Creative", service: "Web Apps", amount: 1250, status: "Pending", date: "2026-12-17" },
] as const;

export const projects = [
	{ name: "Website Redesign", client: "Willow Bakery", status: "Active", date: "2026-10-05" },
	{ name: "Brand Design", client: "Bloom Creative", status: "Active", date: "2026-11-08" },
	{ name: "Monthly Maintenance", client: "Willow Bakery", status: "Active", date: "2026-11-20" },
	{ name: "Website Design", client: "Summit Fitness", status: "Completed", date: "2026-12-05" },
	{ name: "Logo Design", client: "Maple & Pine Co.", status: "Completed", date: "2026-12-10" },
	{ name: "Online Store", client: "Riverside Cafe", status: "Planning", date: "2026-12-20" },
] as const;

export const clients = [
	{ name: "Willow Bakery", shortName: "Willow", projects: 2, status: "Active", date: "2026-10-04" },
	{ name: "Bloom Creative", shortName: "Bloom", projects: 1, status: "Active", date: "2026-11-08" },
	{ name: "Summit Fitness", shortName: "Summit", projects: 1, status: "Active", date: "2026-10-10" },
	{ name: "Riverside Cafe", shortName: "Riverside", projects: 1, status: "Inactive", date: "2026-11-20" },
	{ name: "Maple & Pine Co.", shortName: "Maple", projects: 1, status: "Inactive", date: "2026-09-01" },
	{ name: "Oak & Ivy Florals", shortName: "Oak", projects: 0, status: "Inactive", date: "2026-09-15" },
] as const;

export const commissions = [
	{ recipient: "Alex Morgan", project: "Website Redesign", amount: 800, status: "Paid", date: "2026-12-15" },
	{ recipient: "Jordan Lee", project: "Brand Design", amount: 400, status: "Paid", date: "2026-11-20" },
	{ recipient: "Taylor Reed", project: "Online Store", amount: 400, status: "Pending", date: "2026-12-21" },
] as const;
