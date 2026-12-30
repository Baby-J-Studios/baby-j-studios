"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { Plus, Upload } from "lucide-react";
import { initialClients } from "@/components/admin/Clients/clients-data";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { invoiceStatuses } from "./invoices-data";

export default function NewInvoiceDialog() {
	const fileInput = useRef<HTMLInputElement>(null);
	const [selectedFile, setSelectedFile] = useState<File | null>(null);

	function onOpenChange(open: boolean) {
		if (!open) setSelectedFile(null);
	}

	function onBrowseFiles() {
		fileInput.current?.click();
	}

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

	return (
		<Dialog onOpenChange={onOpenChange}>
			<DialogTrigger render={<Button type="button" />}>
				<Plus aria-hidden="true" />New Invoice
			</DialogTrigger>
			<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
				<DialogHeader>
					<DialogTitle>New Invoice</DialogTitle>
					<DialogDescription>Enter invoice details. Changes and files will not be saved.</DialogDescription>
				</DialogHeader>
				<FieldGroup className="sm:grid sm:grid-cols-2 sm:gap-x-4">
					<Field>
						<Label htmlFor="invoice-client">Client</Label>
						<NativeSelect id="invoice-client" defaultValue="">
							<NativeSelectOption value="" disabled>Select a client</NativeSelectOption>
							{initialClients.map((client) => (
								<NativeSelectOption key={client.id} value={client.id}>{client.name}</NativeSelectOption>
							))}
						</NativeSelect>
					</Field>
					<Field>
						<Label htmlFor="invoice-description">Description</Label>
						<Input id="invoice-description" placeholder="Enter description" />
					</Field>
					<Field>
						<Label htmlFor="invoice-amount">Amount</Label>
						<div className="relative">
							<span className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" aria-hidden="true">$</span>
							<Input id="invoice-amount" type="number" step="any" placeholder="0.00" className="pl-7" />
						</div>
					</Field>
					<Field>
						<Label htmlFor="invoice-due-date">Due date</Label>
						<Input id="invoice-due-date" type="date" />
					</Field>
					<Field>
						<Label htmlFor="invoice-status">Status</Label>
						<NativeSelect id="invoice-status" defaultValue="Draft">
							{invoiceStatuses.map((status) => (
								<NativeSelectOption key={status} value={status}>{status}</NativeSelectOption>
							))}
						</NativeSelect>
					</Field>
					<Field className="sm:col-span-2">
						<div className="flex items-center gap-2">
							<Checkbox id="invoice-recurring" />
							<Label htmlFor="invoice-recurring">Recurring invoice</Label>
						</div>
					</Field>
					<Field className="sm:col-span-2">
						<Label htmlFor="invoice-document">Invoice document</Label>
						<div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-6 text-center" onDragOver={onDragOver} onDrop={onDrop}>
							<Upload className="size-6 text-muted-foreground" aria-hidden="true" />
							<p className="text-sm text-muted-foreground">Drag and drop a file here, or browse files. Files will not be uploaded.</p>
							<Button type="button" variant="outline" onClick={onBrowseFiles}>Browse files</Button>
							<input ref={fileInput} id="invoice-document" type="file" onChange={onFileChange} hidden />
							<p className="break-all text-sm text-muted-foreground" aria-live="polite">{selectedFile?.name}</p>
						</div>
					</Field>
				</FieldGroup>
				<DialogFooter>
					<DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
					<Button type="button" aria-disabled="true">Save Invoice</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
