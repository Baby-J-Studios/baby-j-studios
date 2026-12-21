import Link from "next/link";
import { AdminSectionPage } from "@/components/admin/admin-section-page";
import LeadStatusBadge from "@/components/admin/Leads/LeadStatusBadge";
import { leads } from "@/components/admin/Leads/leads-data";

export default async function LeadDetailsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const lead = leads.find((item) => item.id.toString() === id);

	if (!lead) {
		return (
			<AdminSectionPage
				title="Lead not found"
				description="That lead could not be found."
			>
				<Link
					href="/admin/leads"
					className="text-sm font-medium underline underline-offset-4"
				>
					Back to leads
				</Link>
			</AdminSectionPage>
		);
	}

	return (
		<AdminSectionPage
			title={lead.name}
			description="Review an individual lead record."
		>
			<div className="rounded-xl border bg-card p-6">
				<div className="grid gap-6 sm:grid-cols-2">
					<div>
						<p className="text-sm text-muted-foreground">Business type</p>
						<p className="mt-1 font-medium">{lead.businessType}</p>
					</div>
					<div>
						<p className="text-sm text-muted-foreground">Estimated value</p>
						<p className="mt-1 font-medium">${lead.value.toLocaleString()}</p>
					</div>
					<div>
						<p className="text-sm text-muted-foreground">Source</p>
						<p className="mt-1 font-medium">
							{lead.source}
							{lead.sourceDetail ? ` (${lead.sourceDetail})` : ""}
						</p>
					</div>
					<div>
						<p className="text-sm text-muted-foreground">Status</p>
						<div className="mt-1">
							<LeadStatusBadge status={lead.status} />
						</div>
					</div>
					<div>
						<p className="text-sm text-muted-foreground">Last outreach</p>
						<p className="mt-1 font-medium">{lead.lastOutreach}</p>
					</div>
				</div>
				<Link
					href="/admin/leads"
					className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
				>
					Back to leads
				</Link>
			</div>
		</AdminSectionPage>
	);
}
