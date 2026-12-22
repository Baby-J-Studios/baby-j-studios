export type LeadStatus =
	| "New Lead"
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
	source: "" | "Cold Outreach" | "Referral" | "Networking";
	sourceDetail?: string;
	status: LeadStatus;
	lastOutreach: string;
	contactName: string;
	email: string;
	website: string;
	location: string;
	targetStart: string;
	outreach: LeadOutreach[];
	notes: string[];
	files: string[];
};

export type LeadOutreach = {
	date: string;
	title: string;
	detail: string;
	type: "email" | "meeting" | "note";
};

export const leads: Lead[] = [
	{
		id: 1,
		name: "Riverside Cafe",
		businessType: "Restaurant",
		value: 2200,
		source: "",
		status: "New Lead",
		lastOutreach: "Dec 14, 2026",
		contactName: "Maria Lopez",
		email: "maria@riversidecafe.com",
		website: "riversidecafe.com",
		location: "Indianapolis, IN",
		targetStart: "Jan 2027",
		outreach: [
			{
				date: "Dec 14, 2026",
				title: "Email sent",
				detail: "Intro and website services overview",
				type: "email",
			},
			{
				date: "Dec 16, 2026",
				title: "Email received",
				detail: "Interested in learning more. Scheduled a discovery call.",
				type: "email",
			},
			{
				date: "Dec 17, 2026",
				title: "Meeting scheduled",
				detail: "Discovery call at 2:00 PM EST",
				type: "meeting",
			},
		],
		notes: ["Interested in refreshing the cafe website before the new year."],
		files: ["Riverside website brief.pdf"],
	},
	{
		id: 2,
		name: "Summit Fitness",
		businessType: "Fitness Studio",
		value: 1800,
		source: "",
		status: "New Lead",
		lastOutreach: "Dec 12, 2026",
		contactName: "Truman Hayes",
		email: "truman@summitfitness.com",
		website: "summitfitness.com",
		location: "Carmel, IN",
		targetStart: "Feb 2027",
		outreach: [
			{
				date: "Dec 12, 2026",
				title: "Referral introduction",
				detail: "Introduced by Truman's colleague.",
				type: "note",
			},
		],
		notes: ["Looking for a modern class schedule and membership experience."],
		files: [],
	},
	{
		id: 3,
		name: "Oak & Ivy Florals",
		businessType: "Florist",
		value: 1500,
		source: "Cold Outreach",
		status: "Discovery",
		lastOutreach: "Dec 11, 2026",
		contactName: "Avery Green",
		email: "avery@oakivyflorals.com",
		website: "oakivyflorals.com",
		location: "Fishers, IN",
		targetStart: "Mar 2027",
		outreach: [
			{
				date: "Dec 11, 2026",
				title: "Email sent",
				detail: "Shared examples of small-business websites.",
				type: "email",
			},
		],
		notes: ["Would like to improve online ordering for seasonal arrangements."],
		files: [],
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
		contactName: "Jordan Lee",
		email: "jordan@pixelprint.co",
		website: "pixelprint.co",
		location: "Indianapolis, IN",
		targetStart: "Jan 2027",
		outreach: [
			{
				date: "Dec 10, 2026",
				title: "Proposal sent",
				detail: "Sent project scope and estimated timeline.",
				type: "email",
			},
		],
		notes: ["Referred by Leigh. Proposal includes a product gallery."],
		files: ["Pixel Print proposal.pdf"],
	},
	{
		id: 5,
		name: "Northstar Bakery",
		businessType: "Bakery",
		value: 1200,
		source: "Cold Outreach",
		status: "Negotiating",
		lastOutreach: "Dec 9, 2026",
		contactName: "Sam Carter",
		email: "sam@northstarbakery.com",
		website: "northstarbakery.com",
		location: "Noblesville, IN",
		targetStart: "Apr 2027",
		outreach: [
			{
				date: "Dec 9, 2026",
				title: "Email received",
				detail: "Discussed options for online ordering.",
				type: "email",
			},
		],
		notes: ["Confirm online ordering requirements and menu update workflow."],
		files: [],
	},
	{
		id: 6,
		name: "Brightside Dental",
		businessType: "Dental Practice",
		value: 3200,
		source: "Networking",
		status: "On Hold",
		lastOutreach: "Dec 8, 2026",
		contactName: "Riley Morgan",
		email: "riley@brightsidedental.com",
		website: "brightsidedental.com",
		location: "Westfield, IN",
		targetStart: "To be determined",
		outreach: [
			{
				date: "Dec 8, 2026",
				title: "Networking introduction",
				detail: "Discussed a possible website refresh next quarter.",
				type: "note",
			},
		],
		notes: ["Follow up when the practice has finalized its next-quarter budget."],
		files: [],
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
		contactName: "Maya Patel",
		email: "maya@greenlinelandscaping.com",
		website: "greenlinelandscaping.com",
		location: "Indianapolis, IN",
		targetStart: "Jan 2027",
		outreach: [
			{
				date: "Dec 7, 2026",
				title: "Project confirmed",
				detail: "Approved the website redesign proposal.",
				type: "note",
			},
		],
		notes: ["Converted from a referral. Prepare kickoff materials."],
		files: ["Greenline project scope.pdf"],
	},
	{
		id: 8,
		name: "Coastal Rentals",
		businessType: "Rental Agency",
		value: 2800,
		source: "Cold Outreach",
		status: "Rejected",
		lastOutreach: "Dec 5, 2026",
		contactName: "Casey Brooks",
		email: "casey@coastalrentals.com",
		website: "coastalrentals.com",
		location: "Indianapolis, IN",
		targetStart: "Not planned",
		outreach: [
			{
				date: "Dec 5, 2026",
				title: "Email sent",
				detail: "Shared an initial project estimate.",
				type: "email",
			},
		],
		notes: ["Decided to postpone the website project."],
		files: [],
	},
	{
		id: 9,
		name: "Willow & Stone Interiors",
		businessType: "Interior Design",
		value: 3500,
		source: "",
		status: "New Lead",
		lastOutreach: "Dec 20, 2026",
		contactName: "Taylor Reed",
		email: "taylor@willowstone.example.com",
		website: "willowstone.example.com",
		location: "Indianapolis, IN",
		targetStart: "Feb 2027",
		outreach: [],
		notes: ["Interested in a portfolio website for recent projects."],
		files: [],
	},
	{
		id: 10,
		name: "Cedar Grove Yoga",
		businessType: "Yoga Studio",
		value: 2000,
		source: "",
		status: "New Lead",
		lastOutreach: "Dec 19, 2026",
		contactName: "Jamie Chen",
		email: "jamie@cedargrove.example.com",
		website: "cedargrove.example.com",
		location: "Carmel, IN",
		targetStart: "Mar 2027",
		outreach: [],
		notes: ["Looking for a website with a class schedule."],
		files: [],
	},
	{
		id: 11,
		name: "Bluebird Bookshop",
		businessType: "Bookstore",
		value: 2600,
		source: "",
		status: "New Lead",
		lastOutreach: "Dec 18, 2026",
		contactName: "Alex Carter",
		email: "alex@bluebirdbooks.example.com",
		website: "bluebirdbooks.example.com",
		location: "Fishers, IN",
		targetStart: "Apr 2027",
		outreach: [],
		notes: ["Potential project includes an events calendar and book catalog."],
		files: [],
	},
];
