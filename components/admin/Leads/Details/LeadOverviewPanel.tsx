import type { ReactNode } from "react";
import type { Lead, LeadOutreach } from "../leads-data";
import LeadOutreachTimeline from "./LeadOutreachTimeline";

type LeadOverviewPanelProps = {
	lead: Lead;
	outreach: LeadOutreach[];
	onLogOutreach: () => void;
};

export default function LeadOverviewPanel({
	lead,
	outreach,
	onLogOutreach,
}: LeadOverviewPanelProps) {
	return (
		<div className="grid gap-4 lg:grid-cols-2">
			<section className="rounded-xl border bg-card">
				<div className="flex items-center justify-between border-b p-4">
					<h2 className="font-semibold">Lead Details</h2>
					<span className="text-sm text-muted-foreground">
						{lead.businessType}
					</span>
				</div>
				<dl className="divide-y px-4">
					<DetailRow label="Contact" value={lead.contactName} />
					<DetailRow
						label="Email"
						value={
							<a
								href={`mailto:${lead.email}`}
								className="break-all hover:underline"
							>
								{lead.email}
							</a>
						}
					/>
					<DetailRow
						label="Referral Source"
						value={
							lead.sourceDetail
								? `${lead.sourceDetail} (${lead.source})`
								: lead.source
						}
					/>
					<DetailRow
						label="Estimated Value"
						value={`$${lead.value.toLocaleString()}`}
					/>
					<DetailRow label="Target Start" value={lead.targetStart} />
				</dl>
			</section>
			<LeadOutreachTimeline
				entries={outreach}
				onLogOutreach={onLogOutreach}
			/>
		</div>
	);
}

function DetailRow({
	label,
	value,
}: {
	label: string;
	value: ReactNode;
}) {
	return (
		<div className="grid gap-1 py-3 sm:grid-cols-[minmax(8rem,0.7fr)_1.3fr] sm:items-center">
			<dt className="text-sm text-muted-foreground">{label}</dt>
			<dd className="min-w-0 text-sm font-medium">{value}</dd>
		</div>
	);
}
