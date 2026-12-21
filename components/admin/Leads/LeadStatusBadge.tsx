type LeadStatus =
	| "New"
	| "Contacted"
	| "In Discussion"
	| "Proposal Sent";

const statusStyles: Record<LeadStatus, string> = {
	New: "bg-sky-100 text-sky-700",
	Contacted: "bg-blue-100 text-blue-700",
	"In Discussion": "bg-amber-100 text-amber-700",
	"Proposal Sent": "bg-violet-100 text-violet-700",
};

export default function LeadStatusBadge({ status }: { status: LeadStatus }) {
	return (
		<span
			className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusStyles[status]}`}
		>
			{status}
		</span>
	);
}
