"use client";

import { CalendarDays } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "./OverviewTab";
import RevenueTab from "./RevenueTab";
import ProjectsTab from "./ProjectsTab";
import ClientsTab from "./ClientsTab";
import CommissionTab from "./CommissionTab";
import CustomTab from "./CustomTab";

const dateRanges = ["Last Month", "Last 3 Months", "Last 6 Months", "This Year", "All Time"];

export default function ReportsView() {
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="text-2xl font-bold">Reports</h1>
				<Select defaultValue="Last 3 Months">
					<SelectTrigger aria-label="Report date range" className="bg-card">
						<CalendarDays aria-hidden="true" />
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{dateRanges.map((range) => <SelectItem key={range} value={range}>{range}</SelectItem>)}
					</SelectContent>
				</Select>
			</div>
			<p className="text-sm text-muted-foreground">Sample data · Date range selection does not filter results.</p>
			<Tabs defaultValue="overview" className="gap-4">
				<TabsList aria-label="Report sections" className="h-auto w-full justify-start gap-1 overflow-x-auto bg-transparent p-0">
					{["Overview", "Revenue", "Projects", "Clients", "Commission", "Custom"].map((tab) => (
						<TabsTrigger key={tab} value={tab.toLowerCase()} className="h-auto flex-none rounded-full bg-muted px-4 py-2 data-active:bg-primary/10 data-active:text-primary data-active:shadow-none">
							{tab}
						</TabsTrigger>
					))}
				</TabsList>
				<TabsContent value="overview"><OverviewTab /></TabsContent>
				<TabsContent value="revenue"><RevenueTab /></TabsContent>
				<TabsContent value="projects"><ProjectsTab /></TabsContent>
				<TabsContent value="clients"><ClientsTab /></TabsContent>
				<TabsContent value="commission"><CommissionTab /></TabsContent>
				<TabsContent value="custom"><CustomTab /></TabsContent>
			</Tabs>
		</div>
	);
}
