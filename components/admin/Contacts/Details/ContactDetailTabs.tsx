import type { ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ContactDetailTabs({
	selectedTab,
	onTabChange,
	children,
}: {
	selectedTab: string;
	onTabChange: (tab: string) => void;
	children: ReactNode;
}) {
	const tabClassName = "h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-blue-700 data-active:text-blue-700 group-data-[variant=line]/tabs-list:data-active:bg-blue-50";

	return (
		<Tabs value={selectedTab} onValueChange={onTabChange} className="gap-0">
			<TabsList variant="line" aria-label="Contact details sections" className="h-auto w-full justify-start gap-0 overflow-x-auto rounded-none border-b p-0">
				<TabsTrigger value="overview" className={tabClassName}>Overview</TabsTrigger>
				<TabsTrigger value="projects" className={tabClassName}>Past Projects (2)</TabsTrigger>
				<TabsTrigger value="notes" className={tabClassName}>Notes</TabsTrigger>
				<TabsTrigger value="payments" className={tabClassName}>Payments &amp; Timesheets</TabsTrigger>
			</TabsList>
			{children}
		</Tabs>
	);
}
