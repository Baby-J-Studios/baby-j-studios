export const contractStatuses = ["Draft", "Sent", "Signed", "Expired", "Cancelled"] as const;

export type ContractStatus = (typeof contractStatuses)[number];

export type Contract = {
	id: string;
	client: string;
	value: string;
	status: ContractStatus;
	sent: string;
	signed: string;
};

export const contracts: Contract[] = [
	{ id: "CONT-005", client: "Oak & Ivy Florals", value: "$1,500", status: "Draft", sent: "—", signed: "" },
	{ id: "CONT-004", client: "Summit Fitness", value: "$1,800", status: "Sent", sent: "Dec 12, 2026", signed: "" },
	{ id: "CONT-003", client: "Riverside Cafe", value: "$2,200", status: "Signed", sent: "Dec 8, 2026", signed: "2026-12-11" },
	{ id: "CONT-002", client: "Bloom Creative", value: "$2,500", status: "Expired", sent: "Nov 1, 2026", signed: "" },
	{ id: "CONT-001", client: "Summit Fitness", value: "$1,200", status: "Cancelled", sent: "Oct 15, 2026", signed: "" },
];
