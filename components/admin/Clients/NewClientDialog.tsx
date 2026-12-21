"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { NewClientDetails } from "./clients-data";

type NewClientDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onCreateClient: (client: NewClientDetails) => void;
};

export default function NewClientDialog({
	open,
	onOpenChange,
	onCreateClient,
}: NewClientDialogProps) {
	const [name, setName] = useState("");
	const [contactName, setContactName] = useState("");
	const [email, setEmail] = useState("");
	const [service, setService] = useState("");

	function handleCreateClient(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		onCreateClient({
			name: name.trim(),
			contactName: contactName.trim(),
			email: email.trim(),
			service: service.trim(),
		});
		setName("");
		setContactName("");
		setEmail("");
		setService("");
		onOpenChange(false);
	}

	function handleClientNameChange(event: ChangeEvent<HTMLInputElement>) {
		setName(event.target.value);
	}

	function handleContactNameChange(event: ChangeEvent<HTMLInputElement>) {
		setContactName(event.target.value);
	}

	function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
		setEmail(event.target.value);
	}

	function handleServiceChange(event: ChangeEvent<HTMLInputElement>) {
		setService(event.target.value);
	}

	function handleCancel() {
		onOpenChange(false);
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				<form onSubmit={handleCreateClient} className="space-y-4">
					<DialogHeader>
						<DialogTitle>Add a client</DialogTitle>
						<DialogDescription>
							Create a sample client record. New clients start with Active status.
						</DialogDescription>
					</DialogHeader>
					<label className="block space-y-1.5 text-sm font-medium">
						Client name
						<Input
							required
							value={name}
							onChange={handleClientNameChange}
						/>
					</label>
					<label className="block space-y-1.5 text-sm font-medium">
						Primary contact
						<Input
							required
							value={contactName}
							onChange={handleContactNameChange}
						/>
					</label>
					<label className="block space-y-1.5 text-sm font-medium">
						Email
						<Input
							required
							type="email"
							value={email}
							onChange={handleEmailChange}
						/>
					</label>
					<label className="block space-y-1.5 text-sm font-medium">
						Service / business type
						<Input
							required
							value={service}
							onChange={handleServiceChange}
						/>
					</label>
					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={handleCancel}
						>
							Cancel
						</Button>
						<Button type="submit">Create Client</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
