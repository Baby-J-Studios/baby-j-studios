"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import {
	CalendarDays,
	ChevronDown,
	FileText,
	Globe2,
	Mail,
	MapPin,
	Plus,
	StickyNote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import LeadStatusBadge from "./LeadStatusBadge";
import type { Lead, LeadOutreach } from "./leads-data";

type LeadTab = "Overview" | "Outreach" | "Notes" | "Files";

function OutreachTimeline({
	entries,
	onLogOutreach,
}: {
	entries: LeadOutreach[];
	onLogOutreach?: () => void;
}) {
	return (
		<section className="rounded-xl border bg-card">
			<div className="flex items-center justify-between gap-3 border-b p-4">
				<h2 className="font-semibold">Outreach Timeline</h2>
				{onLogOutreach && (
					<Button onClick={onLogOutreach} size="sm">
						<Plus aria-hidden="true" />
						Log Outreach
					</Button>
				)}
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
							<li key={`${entry.date}-${entry.title}-${index}`} className="flex gap-3">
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

export default function LeadDetailsView({ lead }: { lead: Lead }) {
	const [activeTab, setActiveTab] = useState<LeadTab>("Overview");
	const [outreach, setOutreach] = useState(lead.outreach);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [outreachType, setOutreachType] = useState("Email sent");
	const [outreachNote, setOutreachNote] = useState("");
	const initials = lead.name
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part[0])
		.join("")
		.toUpperCase();

	const logOutreach = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const type: LeadOutreach["type"] =
			outreachType === "Meeting scheduled"
				? "meeting"
				: outreachType === "Note added"
					? "note"
					: "email";
		setOutreach((current) => [
			{
				date: new Intl.DateTimeFormat("en-US", {
					month: "short",
					day: "numeric",
					year: "numeric",
				}).format(new Date()),
				title: outreachType,
				detail: outreachNote.trim() || "Outreach logged.",
				type,
			},
			...current,
		]);
		setOutreachNote("");
		setDialogOpen(false);
	};

	const tabs: LeadTab[] = ["Overview", "Outreach", "Notes", "Files"];

	return (
		<div className="mx-auto w-full max-w-6xl">
			<div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
				<Link href="/admin/leads" className="hover:text-foreground">
					Leads
				</Link>
				<span aria-hidden="true">›</span>
				<span className="text-foreground">Lead Details</span>
			</div>

			<header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
				<div className="flex min-w-0 items-center gap-4">
					<div
						aria-hidden="true"
						className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-xl font-semibold text-secondary-foreground"
					>
						{initials}
					</div>
					<div className="min-w-0">
						<div className="flex flex-wrap items-center gap-2">
							<h1 className="text-2xl font-semibold tracking-tight">{lead.name}</h1>
							<LeadStatusBadge status={lead.status} />
						</div>
						<div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
							<a
								href={`https://${lead.website}`}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-1 hover:text-foreground"
							>
								<Globe2 className="size-4" aria-hidden="true" />
								{lead.website}
							</a>
							<span aria-hidden="true">·</span>
							<span className="inline-flex items-center gap-1">
								<MapPin className="size-4" aria-hidden="true" />
								{lead.location}
							</span>
						</div>
					</div>
				</div>

				<DropdownMenu>
					<DropdownMenuTrigger>
						<Button variant="outline">
							Actions
							<ChevronDown aria-hidden="true" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuItem onClick={() => setDialogOpen(true)}>
							Log outreach
						</DropdownMenuItem>
						<DropdownMenuItem onClick={() => setActiveTab("Notes")}>
							View notes
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</header>

			<div
				className="mt-5 flex gap-1 overflow-x-auto border-b"
				role="tablist"
				aria-label="Lead details sections"
			>
				{tabs.map((tab) => (
					<button
						key={tab}
						type="button"
						role="tab"
						id={`lead-tab-${tab.toLowerCase()}`}
						aria-controls="lead-tab-panel"
						aria-selected={activeTab === tab}
						className={`shrink-0 border-b-2 px-4 py-2 text-sm font-medium ${
							activeTab === tab
								? "border-primary text-foreground"
								: "border-transparent text-muted-foreground hover:text-foreground"
						}`}
						onClick={() => setActiveTab(tab)}
					>
						{tab === "Outreach" ? `${tab} (${outreach.length})` : tab}
					</button>
				))}
			</div>

			<div
				id="lead-tab-panel"
				role="tabpanel"
				aria-labelledby={`lead-tab-${activeTab.toLowerCase()}`}
				className="mt-4"
			>
				{activeTab === "Overview" && (
					<div className="grid gap-4 lg:grid-cols-2">
						<section className="rounded-xl border bg-card">
							<div className="flex items-center justify-between border-b p-4">
								<h2 className="font-semibold">Lead Details</h2>
								<span className="text-sm text-muted-foreground">
									{lead.businessType}
								</span>
							</div>
							<dl className="divide-y px-4">
								<DetailRow label="Contact" value={lead.contactName} />
								<DetailRow
									label="Email"
									value={
										<a
											href={`mailto:${lead.email}`}
											className="break-all hover:underline"
										>
											{lead.email}
										</a>
									}
								/>
								<DetailRow
									label="Referral Source"
									value={
										lead.sourceDetail
											? `${lead.sourceDetail} (${lead.source})`
											: lead.source
									}
								/>
								<DetailRow
									label="Estimated Value"
									value={`$${lead.value.toLocaleString()}`}
								/>
								<DetailRow label="Target Start" value={lead.targetStart} />
							</dl>
						</section>
						<OutreachTimeline
							entries={outreach}
							onLogOutreach={() => setDialogOpen(true)}
						/>
					</div>
				)}
				{activeTab === "Outreach" && (
					<OutreachTimeline
						entries={outreach}
						onLogOutreach={() => setDialogOpen(true)}
					/>
				)}
				{activeTab === "Notes" && (
					<section className="rounded-xl border bg-card p-4">
						<h2 className="font-semibold">Notes</h2>
						{lead.notes.length > 0 ? (
							<ul className="mt-4 space-y-3">
								{lead.notes.map((note) => (
									<li
										key={note}
										className="rounded-lg bg-muted/50 p-3 text-sm leading-relaxed"
									>
										{note}
									</li>
								))}
							</ul>
						) : (
							<p className="mt-3 text-sm text-muted-foreground">
								No notes have been added.
							</p>
						)}
					</section>
				)}
				{activeTab === "Files" && (
					<section className="rounded-xl border bg-card p-4">
						<h2 className="font-semibold">Files</h2>
						{lead.files.length > 0 ? (
							<ul className="mt-4 space-y-2">
								{lead.files.map((file) => (
									<li
										key={file}
										className="flex items-center gap-2 rounded-lg bg-muted/50 p-3 text-sm"
									>
										<FileText className="size-4 text-muted-foreground" aria-hidden="true" />
										{file}
									</li>
								))}
							</ul>
						) : (
							<p className="mt-3 text-sm text-muted-foreground">
								No files have been added.
							</p>
						)}
					</section>
				)}
			</div>

			<Link
				href="/admin/leads"
				className="mt-5 inline-block text-sm font-medium underline underline-offset-4"
			>
				Back to leads
			</Link>

			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogContent>
					<form onSubmit={logOutreach} className="space-y-4">
						<DialogHeader>
							<DialogTitle>Log outreach</DialogTitle>
							<DialogDescription>
								Add an update to {lead.name}&apos;s outreach timeline.
							</DialogDescription>
						</DialogHeader>
						<label className="block space-y-1.5 text-sm font-medium">
							Outreach type
							<NativeSelect
								value={outreachType}
								onChange={(event) => setOutreachType(event.target.value)}
							>
								<NativeSelectOption value="Email sent">Email sent</NativeSelectOption>
								<NativeSelectOption value="Email received">Email received</NativeSelectOption>
								<NativeSelectOption value="Meeting scheduled">Meeting scheduled</NativeSelectOption>
								<NativeSelectOption value="Note added">Note added</NativeSelectOption>
							</NativeSelect>
						</label>
						<label className="block space-y-1.5 text-sm font-medium">
							Details
							<Input
								value={outreachNote}
								onChange={(event) => setOutreachNote(event.target.value)}
								placeholder="Add a short summary"
							/>
						</label>
						<DialogFooter>
							<Button
								type="button"
								variant="outline"
								onClick={() => setDialogOpen(false)}
							>
								Cancel
							</Button>
							<Button type="submit">Save outreach</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</div>
	);
}

function DetailRow({
	label,
	value,
}: {
	label: string;
	value: ReactNode;
}) {
	return (
		<div className="grid gap-1 py-3 sm:grid-cols-[minmax(8rem,0.7fr)_1.3fr] sm:items-center">
			<dt className="text-sm text-muted-foreground">{label}</dt>
			<dd className="min-w-0 text-sm font-medium">{value}</dd>
		</div>
	);
}
