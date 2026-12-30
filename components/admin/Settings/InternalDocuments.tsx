"use client";

import { useState } from "react";
import { Ellipsis, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import AddDocumentDialog from "./AddDocumentDialog";

const categories = [
	"Pricing Guidelines",
	"Business Policies",
	"Payment Policies",
	"Revision Policies",
	"Standard Operating Procedures",
	"Client Onboarding",
	"Project Guidelines",
];

const documents = [
	{ name: "Service Pricing Guide", category: "Pricing Guidelines", updated: "Dec 12, 2026" },
	{ name: "Business Policies", category: "Business Policies", updated: "Nov 18, 2026" },
	{ name: "Payment Terms", category: "Payment Policies", updated: "Nov 10, 2026" },
	{ name: "Revision Policy", category: "Revision Policies", updated: "Oct 28, 2026" },
	{ name: "Project Workflow", category: "Standard Operating Procedures", updated: "Oct 15, 2026" },
	{ name: "Client Onboarding Checklist", category: "Client Onboarding", updated: "Oct 8, 2026" },
	{ name: "Project Guidelines", category: "Project Guidelines", updated: "Sep 30, 2026" },
];

export default function InternalDocuments() {
	const [search, setSearch] = useState("");
	const [category, setCategory] = useState("all");
	const query = search.trim().toLowerCase();
	const filtered = documents.filter((document) =>
		document.name.toLowerCase().includes(query) && (category === "all" || document.category === category)
	);

	return (
		<Card>
			<CardHeader>
				<CardTitle>Internal Documents & Policies</CardTitle>
				<p className="text-sm text-muted-foreground">Internal business reference documents.</p>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="flex flex-wrap items-center gap-3">
					<div className="relative min-w-48 flex-1">
						<Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
						<Input type="search" aria-label="Search documents" placeholder="Search documents..." className="pl-8" value={search} onChange={(event) => setSearch(event.target.value)} />
					</div>
					<NativeSelect aria-label="Filter documents by category" value={category} onChange={(event) => setCategory(event.target.value)}>
						<NativeSelectOption value="all">Category: All</NativeSelectOption>
						{categories.map((option) => <NativeSelectOption key={option} value={option}>{option}</NativeSelectOption>)}
					</NativeSelect>
					<AddDocumentDialog categories={categories} />
				</div>
				<Table aria-label="Internal documents">
					<TableHeader><TableRow><TableHead>Document Name</TableHead><TableHead>Category</TableHead><TableHead>Last Updated</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
					<TableBody>
						{filtered.length === 0 && <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground"><span role="status">No documents found.</span></TableCell></TableRow>}
						{filtered.map((document) => (
							<TableRow key={document.name}>
								<TableCell className="font-medium">{document.name}</TableCell>
								<TableCell>{document.category}</TableCell>
								<TableCell>{document.updated}</TableCell>
								<TableCell>
									<DropdownMenu>
										<DropdownMenuTrigger render={<Button type="button" variant="ghost" size="icon-sm" aria-label={`Actions for ${document.name}`} />}><Ellipsis aria-hidden="true" /></DropdownMenuTrigger>
										<DropdownMenuContent align="end">
											<DropdownMenuItem disabled>View</DropdownMenuItem>
											<DropdownMenuItem disabled>Edit</DropdownMenuItem>
											<DropdownMenuItem disabled>Delete</DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
