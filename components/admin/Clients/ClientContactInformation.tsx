import { Building2, Mail, MapPin, UserRound } from "lucide-react";

export default function ClientContactInformation({
	contactName,
	email,
	service,
	location,
}: {
	contactName: string;
	email: string;
	service: string;
	location: string;
}) {
	return (
		<section className="rounded-lg border bg-card p-3">
			<h3 className="font-semibold">Contact Information</h3>
			<div className="mt-3 space-y-2 text-sm">
				<p className="flex items-center gap-2 font-medium">
					<UserRound className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
					{contactName}
				</p>
				<a
					href={`mailto:${email}`}
					className="flex items-center gap-2 break-all text-muted-foreground hover:text-foreground"
				>
					<Mail className="size-4 shrink-0" aria-hidden="true" />
					{email}
				</a>
				<p className="flex items-center gap-2 text-muted-foreground">
					<Building2 className="size-4 shrink-0" aria-hidden="true" />
					{service}
				</p>
				<p className="flex items-center gap-2 text-muted-foreground">
					<MapPin className="size-4 shrink-0" aria-hidden="true" />
					{location}
				</p>
			</div>
		</section>
	);
}
