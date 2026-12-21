import { Pencil } from "lucide-react";
import type { ClientRecord } from "../clients-data";

export default function ClientSummaryCard({
	client,
}: {
	client: ClientRecord;
}) {
	const totalProjects = client.projects.length;

	return (
		<section className="rounded-xl border bg-card">
			<h2 className="border-b p-4 font-semibold">Client Summary</h2>
			<dl className="divide-y px-4">
				<SummaryRow label="Total Projects" value={totalProjects.toString()} />
				<SummaryRow
					label="Lifetime Value"
					value={`$${client.totalValue.toLocaleString()}`}
				/>
				<SummaryRow
					label="Outstanding Balance"
					value={`$${client.outstandingBalance.toLocaleString()}`}
				/>
				<SummaryRow label="Last Activity" value={client.lastActivity} />
			</dl>
			<div className="border-t p-4">
				<div className="flex items-center justify-between gap-3">
					<h3 className="font-semibold">Next Action</h3>
					<Pencil className="size-4 text-muted-foreground" aria-hidden="true" />
				</div>
				{client.nextAction ? (
					<div className="mt-2">
						<p className="text-sm font-medium">{client.nextAction.description}</p>
						<p className="mt-1 text-sm text-muted-foreground">
							Due {client.nextAction.dueDate}
						</p>
					</div>
				) : (
					<p className="mt-2 text-sm text-muted-foreground">
						No next action is scheduled.
					</p>
				)}
			</div>
		</section>
	);
}

function SummaryRow({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex items-center justify-between gap-3 py-3 text-sm">
			<dt className="text-muted-foreground">{label}</dt>
			<dd className="font-medium tabular-nums">{value}</dd>
		</div>
	);
}
