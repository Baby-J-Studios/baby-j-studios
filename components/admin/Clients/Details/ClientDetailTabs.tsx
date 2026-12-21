import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ClientContact, ClientInvoice, ClientProject } from "../clients-data";
import ClientContactsPanel from "./ClientContactsPanel";
import ClientInformationCard from "./ClientInformationCard";
import ClientInvoicesPanel from "./ClientInvoicesPanel";
import ClientNotesPanel from "./ClientNotesPanel";
import ClientProjectsPanel from "./ClientProjectsPanel";
import ClientSummaryCard from "./ClientSummaryCard";

export type ClientTab = "Overview" | "Projects" | "Notes" | "Invoices" | "Contacts";

export default function ClientDetailTabs({
	activeTab,
	onTabChange,
	service,
	contactName,
	email,
	location,
	clientSince,
	projects,
	notes,
	invoices,
	contacts,
	totalValue,
	outstandingBalance,
	lastActivity,
	nextActionDescription,
	nextActionDueDate,
}: {
	activeTab: ClientTab;
	onTabChange: (tab: ClientTab) => void;
	service: string;
	contactName: string;
	email: string;
	location: string;
	clientSince: string;
	projects: ClientProject[];
	notes: string[];
	invoices: ClientInvoice[];
	contacts: ClientContact[];
	totalValue: number;
	outstandingBalance: number;
	lastActivity: string;
	nextActionDescription?: string;
	nextActionDueDate?: string;
}) {
	function handleValueChange(value: string | number | null) {
		if (
			value === "Overview" ||
			value === "Projects" ||
			value === "Notes" ||
			value === "Invoices" ||
			value === "Contacts"
		) {
			onTabChange(value);
		}
	}

	return (
		<Tabs value={activeTab} onValueChange={handleValueChange} className="mt-5 gap-0">
			<TabsList
				variant="line"
				aria-label="Client details sections"
				className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b p-0"
			>
				{(["Overview", "Projects", "Notes", "Invoices", "Contacts"] as const).map((tab) => (
					<TabsTrigger
						key={tab}
						value={tab}
						className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground"
					>
						{tab === "Projects"
							? `${tab} (${projects.length})`
							: tab === "Notes"
								? `${tab} (${notes.length})`
								: tab}
					</TabsTrigger>
				))}
			</TabsList>
			<TabsContent value="Overview" className="mt-4" keepMounted>
				<div className="grid gap-4 lg:grid-cols-2">
					<ClientInformationCard
						service={service}
						contactName={contactName}
						email={email}
						location={location}
						clientSince={clientSince}
					/>
					<ClientSummaryCard
						totalProjects={projects.length}
						totalValue={totalValue}
						outstandingBalance={outstandingBalance}
						lastActivity={lastActivity}
						nextActionDescription={nextActionDescription}
						nextActionDueDate={nextActionDueDate}
					/>
				</div>
			</TabsContent>
			<TabsContent value="Projects" className="mt-4">
				<ClientProjectsPanel projects={projects} />
			</TabsContent>
			<TabsContent value="Notes" className="mt-4">
				<ClientNotesPanel notes={notes} />
			</TabsContent>
			<TabsContent value="Invoices" className="mt-4">
				<ClientInvoicesPanel invoices={invoices} />
			</TabsContent>
			<TabsContent value="Contacts" className="mt-4">
				<ClientContactsPanel contacts={contacts} />
			</TabsContent>
		</Tabs>
	);
}
