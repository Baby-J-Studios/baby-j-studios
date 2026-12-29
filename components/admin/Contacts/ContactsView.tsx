"use client";

import { useState } from "react";
import ContactsToolbar from "@/components/admin/Contacts/ContactsToolbar";
import ContactsTable, {
	contacts,
	type ContactSortColumn,
	type SortDirection,
} from "@/components/admin/Contacts/ContactsTable";

export default function ContactsView() {
	const [search, setSearch] = useState("");
	const [role, setRole] = useState("all");
	const [availability, setAvailability] = useState("all");
	const [sortColumn, setSortColumn] = useState<ContactSortColumn>("name");
	const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

	const roles = Array.from(new Set(contacts.map((contact) => contact.role)));
	const availabilityOptions = Array.from(new Set(contacts.map((contact) => contact.availability)));
	const normalizedSearch = search.trim().toLowerCase();
	const displayedContacts = contacts
		.filter((contact) =>
			contact.name.toLowerCase().includes(normalizedSearch) ||
			contact.role.toLowerCase().includes(normalizedSearch) ||
			contact.specialties.some((specialty) => specialty.toLowerCase().includes(normalizedSearch))
		)
		.filter((contact) => role === "all" || contact.role === role)
		.filter((contact) => availability === "all" || contact.availability === availability)
		.sort((first, second) => {
			const comparison = first[sortColumn].localeCompare(second[sortColumn]);
			return sortDirection === "asc" ? comparison : -comparison;
		});

	function onSortChange(column: ContactSortColumn) {
		if (column === sortColumn) {
			setSortDirection((current) => current === "asc" ? "desc" : "asc");
		} else {
			setSortColumn(column);
			setSortDirection("asc");
		}
	}

	return (
		<div className="flex flex-col gap-4">
			<ContactsToolbar
				search={search}
				role={role}
				availability={availability}
				roles={roles}
				availabilityOptions={availabilityOptions}
				onSearchChange={setSearch}
				onRoleChange={setRole}
				onAvailabilityChange={setAvailability}
			/>
			<ContactsTable
				contacts={displayedContacts}
				sortColumn={sortColumn}
				sortDirection={sortDirection}
				onSortChange={onSortChange}
			/>
		</div>
	);
}