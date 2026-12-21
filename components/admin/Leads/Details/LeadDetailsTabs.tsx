export type LeadTab = "Overview" | "Outreach" | "Notes" | "Files";

const tabs: LeadTab[] = ["Overview", "Outreach", "Notes", "Files"];

type LeadDetailsTabsProps = {
	activeTab: LeadTab;
	outreachCount: number;
};

export default function LeadDetailsTabs({
	activeTab,
	outreachCount,
}: LeadDetailsTabsProps) {
	return (
		<div
			className="mt-5 flex gap-1 overflow-x-auto border-b"
			role="tablist"
			aria-label="Lead details sections"
		>
			{tabs.map(function renderTabButton(tab) {
				const isActive = activeTab === tab;
				const label = tab === "Outreach" ? `${tab} (${outreachCount})` : tab;

				return (
					<button
						key={tab}
						type="button"
						role="tab"
						id={`lead-tab-${tab.toLowerCase()}`}
						aria-controls="lead-tab-panel"
						aria-selected={isActive}
						className={`shrink-0 border-b-2 px-4 py-2 text-sm font-medium ${
							isActive
								? "border-primary text-foreground"
								: "border-transparent text-muted-foreground hover:text-foreground"
						}`}
					>
						{label}
					</button>
				);
			})}
		</div>
	);
}
