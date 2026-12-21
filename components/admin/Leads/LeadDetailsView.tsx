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

	function handleOpenOutreachDialog() {
		setDialogOpen(true);
	}

	function handleViewNotes() {
		setActiveTab("Notes");
	}

	function handleTabChange(tab: LeadTab) {
		setActiveTab(tab);
	}

	function handleDialogOpenChange(open: boolean) {
		setDialogOpen(open);
	}

	function handleSaveOutreach(entry: LeadOutreach) {
		setOutreach((current) => [entry, ...current]);
	}

	return (
		<div className="mx-auto w-full max-w-6xl">
			<LeadDetailsHeader
				lead={lead}
				onLogOutreach={handleOpenOutreachDialog}
				onViewNotes={handleViewNotes}
			/>
			<LeadDetailsTabs
				activeTab={activeTab}
				outreachCount={outreach.length}
				onTabChange={handleTabChange}
			/>
			<LeadDetailsTabContent
				activeTab={activeTab}
				lead={lead}
				outreach={outreach}
				onLogOutreach={handleOpenOutreachDialog}
			/>
			<LeadBackLink />
			<LogOutreachDialog
				leadName={lead.name}
				open={dialogOpen}
				onOpenChange={handleDialogOpenChange}
				onSaveOutreach={handleSaveOutreach}
			/>
		</div>
	);
}
