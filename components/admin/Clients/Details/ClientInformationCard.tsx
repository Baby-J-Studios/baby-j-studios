import type { ReactNode } from "react";
import { Mail, MapPin, UserRound } from "lucide-react";
import type { ClientRecord } from "../clients-data";

export default function ClientInformationCard({
	client,
}: {
	client: ClientRecord;
}) {
	return (
		<section className="rounded-xl border bg-card">
			<div className="flex items-center justify-between border-b p-4">
				<h2 className="font-semibold">Client Information</h2>
				<span className="text-sm text-muted-foreground">{client.service}</span>
			</div>
			<dl className="divide-y px-4">
				{renderInfoRow(
					"Primary Contact",
					<span className="inline-flex items-center gap-2">
						<UserRound
							className="size-4 text-muted-foreground"
							aria-hidden="true"
						/>
						{client.contactName}
					</span>,
				)}
				{renderInfoRow(
					"Email",
					<a
						href={`mailto:${client.email}`}
						className="inline-flex items-center gap-2 break-all hover:underline"
					>
						<Mail
							className="size-4 shrink-0 text-muted-foreground"
							aria-hidden="true"
						/>
						{client.email}
					</a>,
				)}
				{renderInfoRow(
					"Location",
					<span className="inline-flex items-center gap-2">
						<MapPin
							className="size-4 text-muted-foreground"
							aria-hidden="true"
						/>
						{client.location}
					</span>,
				)}
				{renderInfoRow("Client Since", client.clientSince)}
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
