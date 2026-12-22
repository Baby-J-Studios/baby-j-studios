import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import ClientsTable from "@/components/admin/Clients/ClientsTable";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

export default function ClientsPage() {
	return (
		<div>
			<div className="flex flex-row justify-between items-center">
				<div className="mb-4 flex flex-col">
					<h1 className="text-2xl font-bold">Clients</h1>
					<p className="text-muted-foreground">Manage your client relationships, contact details, and project history.</p>
				</div>
				<Dialog>
					<DialogTrigger render={<Button />}>
						<Plus />
						Add Client
					</DialogTrigger>
					<DialogContent className="sm:max-w-xl">
						<form className="space-y-4">
							<DialogHeader>
								<DialogTitle>Add Client</DialogTitle>
								<DialogDescription>
									Enter the details for your new client.
								</DialogDescription>
							</DialogHeader>
							<div className="space-y-2">
								<Label htmlFor="client-name">Client Name</Label>
								<Input id="client-name" name="clientName" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="client-company">Company</Label>
								<Input id="client-company" name="company" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="client-email">Email Address</Label>
								<Input id="client-email" name="email" type="email" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="client-industry">Industry</Label>
								<Input id="client-industry" name="industry" />
							</div>
							<DialogFooter>
								<DialogClose render={<Button type="button" variant="outline" />}>
									Cancel
								</DialogClose>
								<Button type="button">Submit</Button>
								<Button type="button">Submit &amp; Go to Projects</Button>
							</DialogFooter>
						</form>
					</DialogContent>
				</Dialog>
			</div>
			<ClientsTable />
		</div>
		
		// <AdminSectionPage
		// 	title="Clients"
		// 	description="Manage your client relationships, contact details, and project history."
		// >
		// 	<ClientsTable />
		// </AdminSectionPage>
	);
}
