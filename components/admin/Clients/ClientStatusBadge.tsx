import type { ClientStatus } from "./clients-data";

const statusStyles: Record<ClientStatus, string> = {
	Active: "bg-emerald-100 text-emerald-700",
	Inactive: "bg-slate-100 text-slate-700",
	"On Hold": "bg-amber-100 text-amber-800",
	Former: "bg-violet-100 text-violet-700",
};

export default function ClientStatusBadge({
	status,
}: {
	status: ClientStatus;
}) {
	return (
		<span
			className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusStyles[status]}`}
		>
			{status}
		</span>
	);
}
