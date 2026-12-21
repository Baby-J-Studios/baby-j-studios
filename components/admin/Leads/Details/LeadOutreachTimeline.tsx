import { CalendarDays, Mail, Plus, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LeadOutreach } from "../leads-data";

type LeadOutreachTimelineProps = {
	entries: LeadOutreach[];
	onLogOutreach: () => void;
};

export default function LeadOutreachTimeline({
	entries,
	onLogOutreach,
}: LeadOutreachTimelineProps) {
	return (
		<section className="rounded-xl border bg-card">
			<div className="flex items-center justify-between gap-3 border-b p-4">
				<h2 className="font-semibold">Outreach Timeline</h2>
				<Button onClick={onLogOutreach} size="sm">
					<Plus aria-hidden="true" />
					Log Outreach
				</Button>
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
