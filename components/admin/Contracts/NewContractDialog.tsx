"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { Upload } from "lucide-react";
import { initialClients } from "@/components/admin/Clients/clients-data";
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
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { contractStatuses } from "./contracts-data";

export default function NewContractDialog({
	open,
	onOpenChange,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	const fileInput = useRef<HTMLInputElement>(null);
	const [selectedFile, setSelectedFile] = useState<File | null>(null);

	function onFileChange(event: ChangeEvent<HTMLInputElement>) {
		setSelectedFile(event.target.files?.[0] ?? null);
		event.target.value = "";
	}

	function onDragOver(event: DragEvent<HTMLDivElement>) {
		event.preventDefault();
	}

	function onDrop(event: DragEvent<HTMLDivElement>) {
		event.preventDefault();
		setSelectedFile(event.dataTransfer.files[0] ?? null);
	}

	function onDialogOpenChange(nextOpen: boolean) {
		if (!nextOpen) setSelectedFile(null);
		onOpenChange(nextOpen);
	}

	return (
		<Dialog open={open} onOpenChange={onDialogOpenChange}>
			<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
				<DialogHeader>
					<DialogTitle>New Contract</DialogTitle>
					<DialogDescription>Enter contract details. Changes and files will not be saved.</DialogDescription>
				</DialogHeader>
				<FieldGroup className="sm:grid sm:grid-cols-2 sm:gap-x-4">
					<Field>
						<Label htmlFor="contract-name">Contract name</Label>
						<Input id="contract-name" placeholder="Enter contract name" />
					</Field>
					<Field>
						<Label htmlFor="contract-client">Client</Label>
						<NativeSelect id="contract-client" defaultValue="">
							<NativeSelectOption value="" disabled>Select a client</NativeSelectOption>
							{initialClients.map((client) => (
								<NativeSelectOption key={client.id} value={client.id}>{client.name}</NativeSelectOption>
							))}
						</NativeSelect>
					</Field>
					<Field>
						<Label htmlFor="contract-value">Contract value</Label>
						<div className="relative">
							<span className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" aria-hidden="true">$</span>
							<Input id="contract-value" type="number" step="any" placeholder="0.00" className="pl-7" />
						</div>
					</Field>
					<Field>
						<Label htmlFor="contract-status">Status</Label>
						<NativeSelect id="contract-status" defaultValue="Draft">
							{contractStatuses.map((status) => (
								<NativeSelectOption key={status} value={status}>{status}</NativeSelectOption>
							))}
						</NativeSelect>
					</Field>
					<Field>
						<Label htmlFor="contract-sent">Sent date (optional)</Label>
						<Input id="contract-sent" type="date" />
					</Field>
					<Field>
						<Label htmlFor="contract-signed">Signed date (optional)</Label>
						<Input id="contract-signed" type="date" />
					</Field>
					<Field className="sm:col-span-2">
						<Label htmlFor="contract-document">Contract document</Label>
						<div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-6 text-center" onDragOver={onDragOver} onDrop={onDrop}>
							<Upload className="size-6 text-muted-foreground" aria-hidden="true" />
							<p className="text-sm text-muted-foreground">Drag and drop a file here, or browse files. Files will not be uploaded.</p>
							<Button type="button" variant="outline" onClick={() => fileInput.current?.click()}>Browse files</Button>
							<input ref={fileInput} id="contract-document" type="file" onChange={onFileChange} hidden />
							<p className="break-all text-sm text-muted-foreground" aria-live="polite">{selectedFile?.name}</p>
						</div>
					</Field>
				</FieldGroup>
				<DialogFooter>
					<DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
					<Button type="button" aria-disabled="true">Save Contract</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
