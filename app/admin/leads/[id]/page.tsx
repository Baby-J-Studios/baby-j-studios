import Link from "next/link";
import { AdminSectionPage } from "@/components/admin/admin-section-page";
import LeadDetailsView from "@/components/admin/Leads/LeadDetailsView";
import { leads } from "@/components/admin/Leads/leads-data";
import { ArrowLeft } from "lucide-react";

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
				className="mt-5 flex w-fit text-sm bg-blush-pink text-card px-2 py-2 rounded-3xl"
			>
				<ArrowLeft />
				Back to leads
			</Link>
			</AdminSectionPage>
		);
	}

	return <LeadDetailsView lead={lead} />;
}
