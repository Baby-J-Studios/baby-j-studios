"use client";

import { useState } from "react";
import type { Lead, LeadOutreach } from "./leads-data";
import LeadBackLink from "./Details/LeadBackLink";
import LeadDetailsHeader from "./Details/LeadDetailsHeader";
import LeadDetailsTabContent from "./Details/LeadDetailsTabContent";
import LeadDetailsTabs, { type LeadTab } from "./Details/LeadDetailsTabs";
import LogOutreachDialog from "./Details/LogOutreachDialog";

export default function LeadDetailsView({ lead }: { lead: Lead }) {
	const [activeTab, setActiveTab] = useState<LeadTab>("Overview");
	const [outreach, setOutreach] = useState(lead.outreach);
	const [dialogOpen, setDialogOpen] = useState(false);

	function openOutreachDialog() {
		setDialogOpen(true);
	}

	function showNotes() {
		setActiveTab("Notes");
	}

	function saveOutreach(entry: LeadOutreach) {
		setOutreach((current) => [entry, ...current]);
	}

	return (
		<div className="mx-auto w-full max-w-6xl">
			<LeadDetailsHeader
				lead={lead}
				onLogOutreach={openOutreachDialog}
				onViewNotes={showNotes}
			/>
			<LeadDetailsTabs
				activeTab={activeTab}
				outreachCount={outreach.length}
				onTabChange={setActiveTab}
			/>
			<LeadDetailsTabContent
				activeTab={activeTab}
				lead={lead}
				outreach={outreach}
				onLogOutreach={openOutreachDialog}
			/>
			<LeadBackLink />
			<LogOutreachDialog
				leadName={lead.name}
				open={dialogOpen}
				onOpenChange={setDialogOpen}
				onSave={saveOutreach}
			/>
		</div>
	);
}
