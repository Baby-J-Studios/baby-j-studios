export type InvoiceDetails = {
	project: string;
	issueDate: string;
	amountPaid: number;
	payments: {
		description: string;
		amount: number;
		status: "Draft" | "Pending" | "Paid";
		dueDate: string;
	}[];
};

export const invoiceDetails: Record<string, InvoiceDetails> = {
	"BJS-006": {
		project: "Website Redesign", issueDate: "Nov 28, 2026", amountPaid: 800,
		payments: [
			{ description: "Deposit (50%)", amount: 800, status: "Paid", dueDate: "Nov 28, 2026" },
			{ description: "Final Payment (50%)", amount: 800, status: "Pending", dueDate: "Dec 20, 2026" },
		],
	},
	"BJS-005": {
		project: "Brand Design", issueDate: "Nov 28, 2026", amountPaid: 625,
		payments: [
			{ description: "Deposit (50%)", amount: 625, status: "Paid", dueDate: "Nov 28, 2026" },
			{ description: "Final Payment (50%)", amount: 625, status: "Pending", dueDate: "Dec 18, 2026" },
		],
	},
	"BJS-004": {
		project: "Website Design", issueDate: "Nov 20, 2026", amountPaid: 900,
		payments: [
			{ description: "Deposit (50%)", amount: 450, status: "Paid", dueDate: "Nov 20, 2026" },
			{ description: "Final Payment (50%)", amount: 450, status: "Paid", dueDate: "Dec 12, 2026" },
		],
	},
	"BJS-003": {
		project: "Website Maintenance", issueDate: "Nov 15, 2026", amountPaid: 200,
		payments: [
			{ description: "Deposit (50%)", amount: 100, status: "Paid", dueDate: "Nov 15, 2026" },
			{ description: "Final Payment (50%)", amount: 100, status: "Paid", dueDate: "Dec 1, 2026" },
		],
	},
	"BJS-002": {
		project: "Website Design", issueDate: "Nov 1, 2026", amountPaid: 2200,
		payments: [
			{ description: "Deposit (50%)", amount: 1100, status: "Paid", dueDate: "Nov 1, 2026" },
			{ description: "Final Payment (50%)", amount: 1100, status: "Paid", dueDate: "Nov 25, 2026" },
		],
	},
	"BJS-001": {
		project: "Brand Design", issueDate: "Dec 15, 2026", amountPaid: 0,
		payments: [
			{ description: "Deposit (50%)", amount: 375, status: "Draft", dueDate: "Dec 15, 2026" },
			{ description: "Final Payment (50%)", amount: 375, status: "Draft", dueDate: "Jan 5, 2027" },
		],
	},
};
