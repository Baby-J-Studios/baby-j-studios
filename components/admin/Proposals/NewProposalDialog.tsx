"use client";

import { useState } from "react";
import { ChevronDown, Plus, Upload } from "lucide-react";
import { initialClients } from "@/components/admin/Clients/clients-data";
import NewContractDialog from "@/components/admin/Contracts/NewContractDialog";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { proposalStatuses } from "./proposals-data";

export default function NewProposalDialog() {
	const [open, setOpen] = useState(false);
	const [contractOpen, setContractOpen] = useState(false);

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger render={<Button type="button" />}>
					<Plus aria-hidden="true" />New<ChevronDown aria-hidden="true" />
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end">
					<DropdownMenuItem onClick={() => setOpen(true)}>Proposal</DropdownMenuItem>
					<DropdownMenuItem onClick={() => setContractOpen(true)}>Contract</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
			<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
				<DialogHeader>
					<DialogTitle>New Proposal</DialogTitle>
					<DialogDescription>Enter proposal details. Changes will not be saved.</DialogDescription>
				</DialogHeader>
				<FieldGroup className="sm:grid sm:grid-cols-2 sm:gap-x-4">
					<Field>
						<Label htmlFor="proposal-name">Proposal name</Label>
						<Input id="proposal-name" placeholder="Enter proposal name" />
					</Field>
					<Field>
						<Label htmlFor="proposal-client">Client</Label>
						<NativeSelect id="proposal-client" defaultValue="">
							<NativeSelectOption value="" disabled>Select a client</NativeSelectOption>
							{initialClients.map((client) => (
								<NativeSelectOption key={client.id} value={client.id}>{client.name}</NativeSelectOption>
							))}
						</NativeSelect>
					</Field>
					<Field>
						<Label htmlFor="proposal-value">Proposal value</Label>
						<Input id="proposal-value" type="number" step="any" placeholder="0.00" />
					</Field>
					<Field>
						<Label htmlFor="proposal-status">Status</Label>
						<NativeSelect id="proposal-status" defaultValue="Draft">
							{proposalStatuses.map((status) => (
								<NativeSelectOption key={status} value={status}>{status}</NativeSelectOption>
							))}
						</NativeSelect>
					</Field>
					<Field>
						<Label htmlFor="proposal-sent">Sent date (optional)</Label>
						<Input id="proposal-sent" type="date" />
					</Field>
					<Field className="sm:col-span-2">
						<Label htmlFor="proposal-document">Document</Label>
						<div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-6 text-center">
							<Upload className="size-6 text-muted-foreground" aria-hidden="true" />
							<p className="text-sm text-muted-foreground">Browse for a file. Uploading and drag-and-drop are not available yet.</p>
							<Label htmlFor="proposal-document">Browse files</Label>
							<Input id="proposal-document" type="file" />
						</div>
					</Field>
				</FieldGroup>
				<DialogFooter>
					<DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
					<Button type="button" aria-disabled="true">Save Proposal</Button>
				</DialogFooter>
			</DialogContent>
			</Dialog>
			<NewContractDialog open={contractOpen} onOpenChange={setContractOpen} />
		</>
	);
}
