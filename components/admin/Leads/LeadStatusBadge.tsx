import { Sparkles } from "lucide-react";
import type { LeadStatus } from "./leads-data";

const statusStyles: Record<LeadStatus, string> = {
	"New Lead": "bg-blue-600 text-white",
	Interested: "bg-emerald-100 text-emerald-700",
	Discovery: "bg-sky-100 text-sky-700",
	"Proposal Sent": "bg-violet-100 text-violet-700",
	Negotiating: "bg-amber-100 text-amber-700",
	"On Hold": "bg-slate-100 text-slate-700",
	Converted: "bg-green-100 text-green-700",
	Rejected: "bg-rose-100 text-rose-700",
	Contacted: "bg-blue-100 text-blue-700",
};

export default function LeadStatusBadge({ status }: { status: LeadStatus }) {
	return (
		<span
			className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusStyles[status]}`}
		>
			{status === "New Lead" && <Sparkles className="mr-1 size-3" aria-hidden="true" />}
			{status}
		</span>
	);
}
