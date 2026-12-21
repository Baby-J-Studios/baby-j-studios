"use client";

import { useRef, type FormEvent } from "react";
import { CalendarDays, Mail, Plus, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import type { LeadOutreach } from "../leads-data";

export default function LeadOutreachTimeline({
	entries,
	leadName,
	onLogOutreach,
}: {
	entries: LeadOutreach[];
	leadName: string;
	onLogOutreach: (entry: LeadOutreach) => void;
}) {
	const dialogActions = useRef<{ close: () => void; unmount: () => void } | null>(null);

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		const data = new FormData(form);
		const title = String(data.get("outreachType"));
		const detail = String(data.get("detail")).trim();
		const type: LeadOutreach["type"] =
			title === "Meeting scheduled"
				? "meeting"
				: title === "Note added"
					? "note"
					: "email";

		onLogOutreach({
			date: new Intl.DateTimeFormat("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric",
			}).format(new Date()),
			title,
			detail: detail || "Outreach logged.",
			type,
		});
		form.reset();
		dialogActions.current?.close();
	}

	return (
		<section className="rounded-xl border bg-card">
			<div className="flex items-center justify-between gap-3 border-b p-4">
				<h2 className="font-semibold">Outreach Timeline</h2>
				<Dialog actionsRef={dialogActions}>
					<DialogTrigger render={<Button size="sm" />}>
						<Plus aria-hidden="true" />
						Log Outreach
					</DialogTrigger>
					<DialogContent>
						<form onSubmit={handleSubmit} className="space-y-4">
							<DialogHeader>
								<DialogTitle>Log outreach</DialogTitle>
								<DialogDescription>
									Add an update to {leadName}&apos;s outreach timeline.
								</DialogDescription>
							</DialogHeader>
							<label className="block space-y-1.5 text-sm font-medium">
								Outreach type
								<NativeSelect name="outreachType" defaultValue="Email sent">
									<NativeSelectOption value="Email sent">Email sent</NativeSelectOption>
									<NativeSelectOption value="Email received">Email received</NativeSelectOption>
									<NativeSelectOption value="Meeting scheduled">Meeting scheduled</NativeSelectOption>
									<NativeSelectOption value="Note added">Note added</NativeSelectOption>
								</NativeSelect>
							</label>
							<label className="block space-y-1.5 text-sm font-medium">
								Details
								<Input name="detail" placeholder="Add a short summary" />
							</label>
							<DialogFooter>
								<DialogClose render={<Button type="button" variant="outline" />}>
									Cancel
								</DialogClose>
								<Button type="submit">Save outreach</Button>
							</DialogFooter>
						</form>
					</DialogContent>
				</Dialog>
			</div>
			{entries.length > 0 ? (
				<ol className="space-y-5 p-4">
					{entries.map((entry, index) => {
						const Icon =
							entry.type === "email"
								? Mail
								: entry.type === "meeting"
									? CalendarDays
									: StickyNote;

						return (
							<li
								key={`${entry.date}-${entry.title}-${index}`}
								className="flex gap-3"
							>
								<span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground">
									<Icon className="size-4" aria-hidden="true" />
								</span>
								<div className="min-w-0">
									<p className="font-medium">
										{entry.date} <span className="text-muted-foreground">·</span>{" "}
										{entry.title}
									</p>
									<p className="mt-1 text-sm text-muted-foreground">
										{entry.detail}
									</p>
								</div>
							</li>
						);
					})}
				</ol>
			) : (
				<p className="p-4 text-sm text-muted-foreground">
					No outreach has been logged yet.
				</p>
			)}
		</section>
	);
}
