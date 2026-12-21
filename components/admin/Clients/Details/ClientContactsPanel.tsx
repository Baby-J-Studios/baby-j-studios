import { Mail } from "lucide-react";
import type { ClientRecord } from "../clients-data";

export default function ClientContactsPanel({
	client,
}: {
	client: ClientRecord;
}) {
	return (
		<section className="rounded-xl border bg-card p-4">
			<h2 className="font-semibold">Contacts</h2>
			{client.contacts.length > 0 ? (
				<ul className="mt-4 grid gap-3 sm:grid-cols-2">
					{client.contacts.map((contact) => (
						<li key={contact.email} className="rounded-lg border p-4">
							<p className="font-medium">{contact.name}</p>
							<p className="mt-1 text-sm text-muted-foreground">{contact.role}</p>
							<a
								href={`mailto:${contact.email}`}
								className="mt-3 inline-flex items-center gap-2 break-all text-sm hover:underline"
							>
								<Mail className="size-4 shrink-0" aria-hidden="true" />
								{contact.email}
							</a>
						</li>
					))}
				</ul>
			) : (
				<p className="mt-3 text-sm text-muted-foreground">
					No contacts have been added.
				</p>
			)}
		</section>
	);
}
