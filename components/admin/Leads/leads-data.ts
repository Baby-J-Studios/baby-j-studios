export type LeadStatus =
	| "Interested"
	| "Discovery"
	| "Proposal Sent"
	| "Negotiating"
	| "On Hold"
	| "Converted"
	| "Rejected"
	| "Contacted";

export type Lead = {
	id: number;
	name: string;
	businessType: string;
	value: number;
	source: "Cold Outreach" | "Referral" | "Networking";
	sourceDetail?: string;
	status: LeadStatus;
	lastOutreach: string;
	updatedAt: number;
};

export const leads: Lead[] = [
	{
		id: 1,
		name: "Riverside Cafe",
		businessType: "Restaurant",
		value: 2200,
		source: "Cold Outreach",
		status: "Interested",
		lastOutreach: "Dec 14, 2026",
		updatedAt: 8,
	},
	{
		id: 2,
		name: "Summit Fitness",
		businessType: "Fitness Studio",
		value: 1800,
		source: "Referral",
		sourceDetail: "Truman",
		status: "Contacted",
		lastOutreach: "Dec 12, 2026",
		updatedAt: 7,
	},
	{
		id: 3,
		name: "Oak & Ivy Florals",
		businessType: "Florist",
		value: 1500,
		source: "Cold Outreach",
		status: "Discovery",
		lastOutreach: "Dec 11, 2026",
		updatedAt: 6,
	},
	{
		id: 4,
		name: "Pixel Print Co.",
		businessType: "Print Shop",
		value: 2500,
		source: "Referral",
		sourceDetail: "Leigh",
		status: "Proposal Sent",
		lastOutreach: "Dec 10, 2026",
		updatedAt: 5,
	},
	{
		id: 5,
		name: "Northstar Bakery",
		businessType: "Bakery",
		value: 1200,
		source: "Cold Outreach",
		status: "Negotiating",
		lastOutreach: "Dec 9, 2026",
		updatedAt: 4,
	},
	{
		id: 6,
		name: "Brightside Dental",
		businessType: "Dental Practice",
		value: 3200,
		source: "Networking",
		status: "On Hold",
		lastOutreach: "Dec 8, 2026",
		updatedAt: 3,
	},
	{
		id: 7,
		name: "Greenline Landscaping",
		businessType: "Landscaping",
		value: 2100,
		source: "Referral",
		sourceDetail: "Maya",
		status: "Converted",
		lastOutreach: "Dec 7, 2026",
		updatedAt: 2,
	},
	{
		id: 8,
		name: "Coastal Rentals",
		businessType: "Rental Agency",
		value: 2800,
		source: "Cold Outreach",
		status: "Rejected",
		lastOutreach: "Dec 5, 2026",
		updatedAt: 1,
	},
];
