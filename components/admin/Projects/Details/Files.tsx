"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Download, Trash2, Upload } from "lucide-react";

const files = [
	{ name: "Project brief.pdf", type: "PDF", uploaded: "Nov 28, 2026" },
	{ name: "Brand assets.zip", type: "ZIP", uploaded: "Nov 30, 2026" },
];

export default function Files() {
	const fileInput = useRef<HTMLInputElement>(null);
	const [selectedFile, setSelectedFile] = useState<File | null>(null);

	function onUploadFile() {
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
		<Card>
			<CardHeader>
				<CardTitle>Files</CardTitle>
				<CardAction>
					<Dialog>
						<DialogTrigger render={<Button type="button" variant="outline" />}>
							<Upload />Upload File
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Upload File</DialogTitle>
								<DialogDescription>Select a file. It will not be uploaded or saved.</DialogDescription>
							</DialogHeader>
							<div
								className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-6 text-center"
								onDragOver={onDragOver}
								onDrop={onDrop}
							>
								<Upload className="size-6 text-muted-foreground" aria-hidden="true" />
								<p>Drag and drop a file here, or choose one.</p>
								<Button type="button" variant="outline" onClick={onUploadFile}>Choose File</Button>
								<input ref={fileInput} type="file" onChange={onFileChange} hidden />
								<p className="break-all text-sm text-muted-foreground" aria-live="polite">{selectedFile?.name}</p>
							</div>
						</DialogContent>
					</Dialog>
				</CardAction>
			</CardHeader>
			<CardContent>
				<ul className="divide-y">
					{files.map((file) => (
						<li key={file.name} className="flex flex-wrap items-center gap-3 py-2">
							<span className="min-w-32 flex-1 font-medium">{file.name}</span>
							<span className="text-muted-foreground">{file.type}</span>
							<span className="text-muted-foreground">Uploaded {file.uploaded}</span>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Download ${file.name}`}><Download /></Button>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${file.name}`}><Trash2 /></Button>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
