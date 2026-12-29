import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import Link from "next/link";
import type { Contact } from "./ContactsTable";

export default function ContactTableRow({ contact }: { contact: Contact }) {
	return (
		<TableRow>
			<TableCell className="font-medium" >
				<Link href={`/admin/contacts/${contact.id}`} className="hover:underline">{contact.name}</Link>
			</TableCell>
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
				<Badge className={contact.availability === "Active" ? "bg-blue-100 text-blue-700" : contact.availability === "Limited" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700"}>
					{contact.availability}
				</Badge>
			</TableCell>
		</TableRow>
	);
}
