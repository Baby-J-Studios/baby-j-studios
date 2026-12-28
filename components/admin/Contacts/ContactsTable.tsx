import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

const contacts = [
	{ name: "Mia Chen", role: "UI/UX Designer", specialties: ["UI/UX", "Branding", "Figma"], rate: "$75/hr", availability: "Available" },
	{ name: "Daniel Park", role: "Developer", specialties: ["Frontend", "React", "Next.js"], rate: "$85/hr", availability: "Available" },
	{ name: "Jordan Lee", role: "Developer", specialties: ["Backend", "API", "Go"], rate: "$90/hr", availability: "Limited" },
	{ name: "Truman Chan", role: "Sales / Referral", specialties: ["Lead Gen", "Outreach", "Sales"], rate: "20% Commission", availability: "Active" },
];

export default function ContactsTable() {
	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm">
			<Table aria-label="Contacts">
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead><span className="sr-only">Select contact</span></TableHead>
						<TableHead>Name</TableHead>
						<TableHead>Role</TableHead>
						<TableHead>Specialties</TableHead>
						<TableHead>Rate / Terms</TableHead>
						<TableHead>Availability</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{contacts.map((contact) => (
						<TableRow key={contact.name}>
							<TableCell><Checkbox aria-label={`Select ${contact.name}`} /></TableCell>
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
