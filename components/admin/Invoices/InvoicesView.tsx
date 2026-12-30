import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InvoicesTable from "./InvoicesTable";
import InvoicesToolbar from "./InvoicesToolbar";

const tabs = [
	{ value: "all", label: "All", count: 6 },
	{ value: "draft", label: "Draft", count: 1 },
	{ value: "pending", label: "Pending", count: 2 },
	{ value: "paid", label: "Paid", count: 3 },
	{ value: "recurring", label: "Recurring", count: 1 },
];

export default function InvoicesView() {
	return (
		<Tabs defaultValue="all" className="gap-4">
			<TabsList aria-label="Invoice sections" className="h-auto w-full justify-start gap-1 overflow-x-auto bg-transparent p-0">
				{tabs.map((tab) => (
					<TabsTrigger key={tab.value} value={tab.value} className="h-auto flex-none rounded-full bg-muted px-4 py-2 data-active:bg-primary/10 data-active:text-primary data-active:shadow-none">
						{tab.label} ({tab.count})
					</TabsTrigger>
				))}
			</TabsList>
			<InvoicesToolbar />
			{tabs.map((tab) => (
				<TabsContent key={tab.value} value={tab.value}>
					<InvoicesTable />
				</TabsContent>
			))}
		</Tabs>
	);
}
