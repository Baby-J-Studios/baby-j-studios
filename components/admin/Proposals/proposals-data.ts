export const proposalStatuses = ["Draft", "Sent", "In Review", "Approved"] as const;

export type ProposalStatus = (typeof proposalStatuses)[number];

export type Proposal = {
	id: string;
	client: string;
	value: string;
	status: ProposalStatus;
	sent: string;
};

export const proposals: Proposal[] = [
	{ id: "PROP-004", client: "Oak & Ivy Florals", value: "$1,500", status: "Draft", sent: "—" },
	{ id: "PROP-003", client: "Summit Fitness", value: "$1,800", status: "Sent", sent: "Dec 12, 2026" },
	{ id: "PROP-002", client: "Riverside Cafe", value: "$2,200", status: "In Review", sent: "Dec 11, 2026" },
	{ id: "PROP-001", client: "Bloom Creative", value: "$2,500", status: "Approved", sent: "Dec 8, 2026" },
];
