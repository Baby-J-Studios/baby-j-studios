import { Card, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const followUps = [
	{ name: "Bloom Creative", detail: "Project updates", due: "Today" },
	{ name: "Willow Bakery", detail: "Proposal follow-up", due: "Dec 16" },
	{ name: "Pine & Maple Co.", detail: "Confirm scope", due: "Dec 17" },
];

export default function UpcomingFollowUps() {
	return (
		<Card className="bg-card p-4 rounded-lg">
			<CardTitle className="text-lg font-semibold">Upcoming Follow-Ups</CardTitle>
			<div className = 'overflow-scroll h-60'>
				{followUps.map((followUp) => (
					<div key={followUp.name} className="flex items-center gap-3 border-b py-3 last:border-b-0">
						<input type="checkbox" disabled aria-label={`${followUp.name} sample follow-up`} />
						<div className="min-w-0 flex-1">
							<span className="font-semibold">{followUp.name}</span>
							<span className="text-muted-foreground"> — {followUp.detail}</span>
						</div>
						<span className="whitespace-nowrap text-sm">{followUp.due}</span>
					</div>
				))}
			</div>
			<Link href="/admin/follow-ups" className="text-sm text-logo-blue flex w-fit items-center gap-1 border-b border-transparent hover:border-current focus-visible:border-current">
				<span>View all</span>
				<ArrowRight className="size-4" />
			</Link>
		</Card>
	)
}
