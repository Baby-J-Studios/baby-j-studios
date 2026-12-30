"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { Plus, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

export default function AddDocumentDialog({ categories }: { categories: string[] }) {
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
			<DialogTrigger render={<Button type="button" />}><Plus aria-hidden="true" />Add Document</DialogTrigger>
			<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
				<DialogHeader>
					<DialogTitle>Add Document</DialogTitle>
					<DialogDescription>Enter document details. Changes and files will not be saved.</DialogDescription>
				</DialogHeader>
				<FieldGroup className="sm:grid sm:grid-cols-2 sm:gap-x-4">
					<Field>
						<Label htmlFor="document-name">Document name</Label>
						<Input id="document-name" placeholder="Enter document name" />
					</Field>
					<Field>
						<Label htmlFor="document-category">Category</Label>
						<NativeSelect id="document-category" defaultValue="" className="w-full">
							<NativeSelectOption value="" disabled>Select a category</NativeSelectOption>
							{categories.map((category) => <NativeSelectOption key={category} value={category}>{category}</NativeSelectOption>)}
						</NativeSelect>
					</Field>
					<Field className="sm:col-span-2">
						<Label htmlFor="document-description">Description (optional)</Label>
						<Textarea id="document-description" placeholder="Enter a description" />
					</Field>
					<Field className="sm:col-span-2">
						<Label htmlFor="document-file">Document</Label>
						<div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-6 text-center" onDragOver={onDragOver} onDrop={onDrop}>
							<Upload className="size-6 text-muted-foreground" aria-hidden="true" />
							<p className="text-sm text-muted-foreground">Drag and drop a file here, or browse files. Files will not be uploaded.</p>
							<Button type="button" variant="outline" onClick={onBrowseFiles}>Browse files</Button>
							<input ref={fileInput} id="document-file" type="file" onChange={onFileChange} hidden />
							<p className="break-all text-sm text-muted-foreground" aria-live="polite">{selectedFile?.name}</p>
						</div>
					</Field>
				</FieldGroup>
				<DialogFooter>
					<DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
					<Button type="button" aria-disabled="true">Save</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
