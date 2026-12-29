"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowDown, ArrowUp } from "lucide-react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

export const contacts = [
	{ name: "Mia Chen", role: "UI/UX Designer", specialties: ["UI/UX", "Branding", "Figma"], rate: "$75/hr", availability: "Available" },
	{ name: "Daniel Park", role: "Developer", specialties: ["Frontend", "React", "Next.js"], rate: "$85/hr", availability: "Available" },
	{ name: "Jordan Lee", role: "Developer", specialties: ["Backend", "API", "Go"], rate: "$90/hr", availability: "Limited" },
	{ name: "Truman Chan", role: "Sales / Referral", specialties: ["Lead Gen", "Outreach", "Sales"], rate: "20% Commission", availability: "Active" },
];

export type Contact = (typeof contacts)[number];
export type ContactSortColumn = "name" | "role" | "availability";
export type SortDirection = "asc" | "desc";

type ContactsTableProps = {
	contacts: Contact[];
	sortColumn: ContactSortColumn;
	sortDirection: SortDirection;
	onSortChange: (column: ContactSortColumn) => void;
};

export default function ContactsTable({ contacts, sortColumn, sortDirection, onSortChange }: ContactsTableProps) {
	const [selectedContacts, setSelectedContacts] = useState<Set<string>>(new Set());

	function onSelectionChange(name: string, checked: boolean) {
		setSelectedContacts((current) => {
			const next = new Set(current);
			if (checked) next.add(name);
			else next.delete(name);
			return next;
		});
	}

	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm *:data-[slot=table-container]:max-h-[60vh] *:data-[slot=table-container]:overflow-y-auto">
			<Table aria-label="Contacts">
				<TableHeader className="sticky top-0 z-10 bg-card">
					<TableRow className="bg-muted/40">
						<TableHead><span className="sr-only">Select contact</span></TableHead>
						<TableHead aria-sort={sortColumn === "name" ? (sortDirection === "asc" ? "ascending" : "descending") : undefined}>
							<button type="button" className="inline-flex items-center gap-1" onClick={() => onSortChange("name")}>
								Name
								{sortColumn === "name" && (sortDirection === "asc" ? <ArrowUp className="size-4" aria-hidden="true" /> : <ArrowDown className="size-4" aria-hidden="true" />)}
							</button>
						</TableHead>
						<TableHead aria-sort={sortColumn === "role" ? (sortDirection === "asc" ? "ascending" : "descending") : undefined}>
							<button type="button" className="inline-flex items-center gap-1" onClick={() => onSortChange("role")}>
								Role
								{sortColumn === "role" && (sortDirection === "asc" ? <ArrowUp className="size-4" aria-hidden="true" /> : <ArrowDown className="size-4" aria-hidden="true" />)}
							</button>
						</TableHead>
						<TableHead>Specialties</TableHead>
						<TableHead>Rate / Terms</TableHead>
						<TableHead aria-sort={sortColumn === "availability" ? (sortDirection === "asc" ? "ascending" : "descending") : undefined}>
							<button type="button" className="inline-flex items-center gap-1" onClick={() => onSortChange("availability")}>
								Availability
								{sortColumn === "availability" && (sortDirection === "asc" ? <ArrowUp className="size-4" aria-hidden="true" /> : <ArrowDown className="size-4" aria-hidden="true" />)}
							</button>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{contacts.length === 0 && (
						<TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">No contacts found.</TableCell></TableRow>
					)}
					{contacts.map((contact) => (
						<TableRow key={contact.name}>
							<TableCell>
							</TableCell>
							<TableCell className="font-medium">{contact.name}</TableCell>
							<TableCell>{contact.role}</TableCell>
							<TableCell>
								<div className="flex flex-wrap gap-1">
									{contact.specialties.map((specialty) => (
										<Badge key={specialty} variant="secondary">{specialty}</Badge>
									))}
								</div>
							</TableCell>
							<TableCell>{contact.rate}</TableCell>
							<TableCell>
								<Badge className={contact.availability === "Limited" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700"}>
									{contact.availability}
								</Badge>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
