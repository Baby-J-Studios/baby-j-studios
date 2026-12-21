import type { Lead } from "./leads-data";
import LeadBackLink from "./Details/LeadBackLink";
import LeadDetailsHeader from "./Details/LeadDetailsHeader";
import LeadDetailsTabContent from "./Details/LeadDetailsTabContent";
import LeadDetailsTabs from "./Details/LeadDetailsTabs";

export default function LeadDetailsView({ lead }: { lead: Lead }) {
	return (
		<div className="mx-auto w-full max-w-6xl">
			<LeadDetailsHeader lead={lead} />
			<LeadDetailsTabs
				activeTab="Overview"
				outreachCount={lead.outreach.length}
			/>
			<LeadDetailsTabContent
				activeTab="Overview"
				lead={lead}
				outreach={lead.outreach}
			/>
			<LeadBackLink />
		</div>
	);
}
