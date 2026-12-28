import ContactsTable from "@/components/admin/Contacts/ContactsTable";
import ContactsToolbar from "@/components/admin/Contacts/ContactsToolbar";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function AdminContactsPage() {
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold">Contacts</h1>
					<p className="text-muted-foreground">Your network of trusted contractors, collaborators, and referral partners.</p>
				</div>
				<Button type="button"><Plus aria-hidden="true" />Add Contact</Button>
			</div>
			<ContactsToolbar />
			<ContactsTable />
		</div>
	);
}
