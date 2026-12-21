"use client";

import { useState, type FormEvent } from "react";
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
	onCreate: (client: NewClientDetails) => void;
};

export default function NewClientDialog({
	open,
	onOpenChange,
	onCreate,
}: NewClientDialogProps) {
	const [name, setName] = useState("");
	const [contactName, setContactName] = useState("");
	const [email, setEmail] = useState("");
	const [service, setService] = useState("");

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		onCreate({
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

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				<form onSubmit={handleSubmit} className="space-y-4">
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
							onChange={(event) => setName(event.target.value)}
						/>
					</label>
					<label className="block space-y-1.5 text-sm font-medium">
						Primary contact
						<Input
							required
							value={contactName}
							onChange={(event) => setContactName(event.target.value)}
						/>
					</label>
					<label className="block space-y-1.5 text-sm font-medium">
						Email
						<Input
							required
							type="email"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
						/>
					</label>
					<label className="block space-y-1.5 text-sm font-medium">
						Service / business type
						<Input
							required
							value={service}
							onChange={(event) => setService(event.target.value)}
						/>
					</label>
					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={() => onOpenChange(false)}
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
