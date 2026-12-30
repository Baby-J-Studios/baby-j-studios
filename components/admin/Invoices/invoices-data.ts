export type InvoiceStatus = "Draft" | "Pending" | "Paid";

export type Invoice = {
	number: string;
	client: string;
	description: string;
	amount: number;
	dueDate: string;
	status: InvoiceStatus;
};

export const invoices: Invoice[] = [
	{ number: "BJS-006", client: "Willow Bakery", description: "Final Payment (50%)", amount: 1600, dueDate: "Dec 20, 2026", status: "Pending" },
	{ number: "BJS-005", client: "Bloom Creative", description: "Milestone 2", amount: 1250, dueDate: "Dec 18, 2026", status: "Pending" },
	{ number: "BJS-004", client: "Summit Fitness", description: "Project Deposit (50%)", amount: 900, dueDate: "Dec 12, 2026", status: "Paid" },
	{ number: "BJS-003", client: "Maple & Pine Co.", description: "Monthly Maintenance", amount: 200, dueDate: "Dec 1, 2026", status: "Paid" },
	{ number: "BJS-002", client: "Riverside Cafe", description: "Website Design", amount: 2200, dueDate: "Nov 25, 2026", status: "Paid" },
	{ number: "BJS-001", client: "Oak & Ivy Florals", description: "Project Deposit", amount: 750, dueDate: "Jan 5, 2027", status: "Draft" },
];
