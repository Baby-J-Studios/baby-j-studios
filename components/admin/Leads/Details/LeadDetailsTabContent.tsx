import type { Lead, LeadOutreach } from "../leads-data";
import type { LeadTab } from "./LeadDetailsTabs";
import LeadFilesPanel from "./LeadFilesPanel";
import LeadNotesPanel from "./LeadNotesPanel";
import LeadOutreachTimeline from "./LeadOutreachTimeline";
import LeadOverviewPanel from "./LeadOverviewPanel";

type LeadDetailsTabContentProps = {
	activeTab: LeadTab;
	lead: Lead;
	outreach: LeadOutreach[];
	onLogOutreach: () => void;
};

export default function LeadDetailsTabContent({
	activeTab,
	lead,
	outreach,
	onLogOutreach,
}: LeadDetailsTabContentProps) {
	return (
		<div
			id="lead-tab-panel"
			role="tabpanel"
			aria-labelledby={`lead-tab-${activeTab.toLowerCase()}`}
			className="mt-4"
		>
			{activeTab === "Overview" && (
				<LeadOverviewPanel
					lead={lead}
					outreach={outreach}
					onLogOutreach={onLogOutreach}
				/>
			)}
			{activeTab === "Outreach" && (
				<LeadOutreachTimeline
					entries={outreach}
					onLogOutreach={onLogOutreach}
				/>
			)}
			{activeTab === "Notes" && <LeadNotesPanel lead={lead} />}
			{activeTab === "Files" && <LeadFilesPanel lead={lead} />}
		</div>
	);
}
