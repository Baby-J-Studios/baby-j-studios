export const invoiceStatuses = ["Draft", "Pending", "Paid"] as const;

export type InvoiceStatus = (typeof invoiceStatuses)[number];

export type Invoice = {
	number: string;
	client: string;
	description: string;
	amount: number;
	dueDate: string;
	status: InvoiceStatus;
	recurring: boolean;
};

export const invoices: Invoice[] = [
	{ number: "BJS-006", client: "Willow Bakery", description: "Final Payment (50%)", amount: 1600, dueDate: "2026-12-20", status: "Pending", recurring: false },
	{ number: "BJS-005", client: "Bloom Creative", description: "Milestone 2", amount: 1250, dueDate: "2026-12-18", status: "Pending", recurring: false },
	{ number: "BJS-004", client: "Summit Fitness", description: "Project Deposit (50%)", amount: 900, dueDate: "2026-12-12", status: "Paid", recurring: false },
	{ number: "BJS-003", client: "Maple & Pine Co.", description: "Monthly Maintenance", amount: 200, dueDate: "2026-12-01", status: "Paid", recurring: true },
	{ number: "BJS-002", client: "Riverside Cafe", description: "Website Design", amount: 2200, dueDate: "2026-11-25", status: "Paid", recurring: false },
	{ number: "BJS-001", client: "Oak & Ivy Florals", description: "Project Deposit", amount: 750, dueDate: "2027-01-05", status: "Draft", recurring: false },
];
