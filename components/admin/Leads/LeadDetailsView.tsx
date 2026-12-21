import type { Lead } from "./leads-data";
import LeadBackLink from "./Details/LeadBackLink";
import LeadDetailsHeader from "./Details/LeadDetailsHeader";
import LeadDetailsTabs from "./Details/LeadDetailsTabs";

export default function LeadDetailsView({ lead }: { lead: Lead }) {
	return (
		<div className="mx-auto w-full max-w-6xl">
			<LeadDetailsHeader lead={lead} />
			<LeadDetailsTabs lead={lead} />
			<LeadBackLink />
		</div>
	);
}
