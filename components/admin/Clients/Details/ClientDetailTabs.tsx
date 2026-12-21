export type ClientTab = "Overview" | "Projects" | "Notes" | "Invoices" | "Contacts";

type ClientDetailTabsProps = {
	activeTab: ClientTab;
	projectCount: number;
	noteCount: number;
	onTabChange: (tab: ClientTab) => void;
};

const tabs: ClientTab[] = ["Overview", "Projects", "Notes", "Invoices", "Contacts"];

export default function ClientDetailTabs({
	activeTab,
	projectCount,
	noteCount,
	onTabChange,
}: ClientDetailTabsProps) {
	return (
		<div
			className="mt-5 flex gap-1 overflow-x-auto border-b"
			role="tablist"
			aria-label="Client details sections"
		>
			{tabs.map(function renderTabButton(tab) {
				const isActive = activeTab === tab;
				const label =
					tab === "Projects"
						? `${tab} (${projectCount})`
						: tab === "Notes"
							? `${tab} (${noteCount})`
							: tab;

				function handleTabClick() {
					onTabChange(tab);
				}

				return (
					<button
						key={tab}
						type="button"
						role="tab"
						id={`client-tab-${tab.toLowerCase()}`}
						aria-controls="client-tab-panel"
						aria-selected={isActive}
						className={`shrink-0 border-b-2 px-4 py-2 text-sm font-medium ${
							isActive
								? "border-primary text-foreground"
								: "border-transparent text-muted-foreground hover:text-foreground"
						}`}
						onClick={handleTabClick}
					>
						{label}
					</button>
				);
			})}
		</div>
	);
}
