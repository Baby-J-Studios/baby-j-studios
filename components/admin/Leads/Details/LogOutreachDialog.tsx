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
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import type { LeadOutreach } from "../leads-data";

type LogOutreachDialogProps = {
	leadName: string;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSaveOutreach: (entry: LeadOutreach) => void;
};

export default function LogOutreachDialog({
	leadName,
	open,
	onOpenChange,
	onSaveOutreach,
}: LogOutreachDialogProps) {
	const [outreachType, setOutreachType] = useState("Email sent");
	const [outreachNote, setOutreachNote] = useState("");

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const type: LeadOutreach["type"] =
			outreachType === "Meeting scheduled"
				? "meeting"
				: outreachType === "Note added"
					? "note"
					: "email";

		onSaveOutreach({
			date: new Intl.DateTimeFormat("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric",
			}).format(new Date()),
			title: outreachType,
			detail: outreachNote.trim() || "Outreach logged.",
			type,
		});
		setOutreachNote("");
		onOpenChange(false);
	}

	function handleOutreachTypeChange(event: ChangeEvent<HTMLSelectElement>) {
		setOutreachType(event.target.value);
	}

	function handleOutreachNoteChange(event: ChangeEvent<HTMLInputElement>) {
		setOutreachNote(event.target.value);
	}

	function handleCancel() {
		onOpenChange(false);
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				<form onSubmit={handleSubmit} className="space-y-4">
					<DialogHeader>
						<DialogTitle>Log outreach</DialogTitle>
						<DialogDescription>
							Add an update to {leadName}&apos;s outreach timeline.
						</DialogDescription>
					</DialogHeader>
					<label className="block space-y-1.5 text-sm font-medium">
						Outreach type
						<NativeSelect
							value={outreachType}
							onChange={handleOutreachTypeChange}
						>
							<NativeSelectOption value="Email sent">Email sent</NativeSelectOption>
							<NativeSelectOption value="Email received">Email received</NativeSelectOption>
							<NativeSelectOption value="Meeting scheduled">Meeting scheduled</NativeSelectOption>
							<NativeSelectOption value="Note added">Note added</NativeSelectOption>
						</NativeSelect>
					</label>
					<label className="block space-y-1.5 text-sm font-medium">
						Details
						<Input
							value={outreachNote}
							onChange={handleOutreachNoteChange}
							placeholder="Add a short summary"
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
						<Button type="submit">Save outreach</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
