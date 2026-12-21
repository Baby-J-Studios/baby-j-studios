import type { ReactNode } from "react";
import { Mail, MapPin, UserRound } from "lucide-react";

export default function ClientInformationCard({
	service,
	contactName,
	email,
	location,
	clientSince,
}: {
	service: string;
	contactName: string;
	email: string;
	location: string;
	clientSince: string;
}) {
	return (
		<section className="rounded-xl border bg-card">
			<div className="flex items-center justify-between border-b p-4">
				<h2 className="font-semibold">Client Information</h2>
				<span className="text-sm text-muted-foreground">{service}</span>
			</div>
			<dl className="divide-y px-4">
				{renderInfoRow(
					"Primary Contact",
					<span className="inline-flex items-center gap-2">
						<UserRound
							className="size-4 text-muted-foreground"
							aria-hidden="true"
						/>
						{contactName}
					</span>,
				)}
				{renderInfoRow(
					"Email",
					<a
						href={`mailto:${email}`}
						className="inline-flex items-center gap-2 break-all hover:underline"
					>
						<Mail
							className="size-4 shrink-0 text-muted-foreground"
							aria-hidden="true"
						/>
						{email}
					</a>,
				)}
				{renderInfoRow(
					"Location",
					<span className="inline-flex items-center gap-2">
						<MapPin
							className="size-4 text-muted-foreground"
							aria-hidden="true"
						/>
						{location}
					</span>,
				)}
				{renderInfoRow("Client Since", clientSince)}
			</dl>
		</section>
	);
}

function renderInfoRow(label: string, children: ReactNode) {
	return (
		<div className="grid gap-1 py-3 sm:grid-cols-[minmax(8rem,0.8fr)_1.2fr] sm:items-center">
			<dt className="text-sm text-muted-foreground">{label}</dt>
			<dd className="min-w-0 text-sm font-medium">{children}</dd>
		</div>
	);
}
