export type LeadTab = "Overview" | "Outreach" | "Notes" | "Files";

const tabs: LeadTab[] = ["Overview", "Outreach", "Notes", "Files"];

type LeadDetailsTabsProps = {
	activeTab: LeadTab;
	outreachCount: number;
	onTabChange: (tab: LeadTab) => void;
};

export default function LeadDetailsTabs({
	activeTab,
	outreachCount,
	onTabChange,
}: LeadDetailsTabsProps) {
	return (
		<div
			className="mt-5 flex gap-1 overflow-x-auto border-b"
			role="tablist"
			aria-label="Lead details sections"
		>
			{tabs.map((tab) => (
				<button
					key={tab}
					type="button"
					role="tab"
					id={`lead-tab-${tab.toLowerCase()}`}
					aria-controls="lead-tab-panel"
					aria-selected={activeTab === tab}
					className={`shrink-0 border-b-2 px-4 py-2 text-sm font-medium ${
						activeTab === tab
							? "border-primary text-foreground"
							: "border-transparent text-muted-foreground hover:text-foreground"
					}`}
					onClick={() => onTabChange(tab)}
				>
					{tab === "Outreach" ? `${tab} (${outreachCount})` : tab}
				</button>
			))}
		</div>
	);
}
