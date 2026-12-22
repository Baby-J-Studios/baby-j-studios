"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Lead, LeadOutreach } from "../leads-data";
import LeadFilesPanel from "./LeadFilesPanel";
import LeadNotesPanel from "./LeadNotesPanel";
import LeadOutreachTimeline from "./LeadOutreachTimeline";
import LeadOverviewPanel from "./LeadOverviewPanel";

export default function LeadDetailsTabs({ lead }: { lead: Lead }) {
	const [outreach, setOutreach] = useState(lead.outreach);

	function handleLogOutreach(entry: LeadOutreach) {
		setOutreach((currentOutreach) => [entry, ...currentOutreach]);
	}

	return (
		<Tabs defaultValue="Overview" className="mt-5 gap-0">
			<TabsList
				variant="line"
				aria-label="Lead details sections"
				className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b p-0"
			>
				<TabsTrigger
					value="Overview"
					className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground"
				>
					Overview
				</TabsTrigger>
				<TabsTrigger
					value="Outreach"
					className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground"
				>
					Outreach ({outreach.length})
				</TabsTrigger>
				<TabsTrigger
					value="Notes"
					className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground"
				>
					Notes
				</TabsTrigger>
				<TabsTrigger
					value="Files"
					className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground"
				>
					Files
				</TabsTrigger>
			</TabsList>
			<TabsContent value="Overview" className="mt-4">
				<LeadOverviewPanel
					lead={lead}
					outreach={outreach}
					onLogOutreach={handleLogOutreach}
				/>
			</TabsContent>
			<TabsContent value="Outreach" className="mt-4">
				<LeadOutreachTimeline
					entries={outreach}
					leadName={lead.name}
					onLogOutreach={handleLogOutreach}
				/>
			</TabsContent>
			<TabsContent value="Notes" className="mt-4">
				<LeadNotesPanel lead={lead} />
			</TabsContent>
			<TabsContent value="Files" className="mt-4">
				<LeadFilesPanel lead={lead} />
			</TabsContent>
		</Tabs>
	);
}
