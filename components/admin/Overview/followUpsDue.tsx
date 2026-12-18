import { Card } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";

export default function FollowUpsDue() {
	return (
		<Card className="bg-card p-4 rounded-lg flex flex-row items-center">
			<CalendarDays className="text-muted-foreground size-13 stroke-purple-500" />
			<div>
				<h2 className="text-lg text-muted-foreground">Follow-Ups Due</h2>
				<p className="font-bold text-3xl">5</p>
			</div>
		</Card>
	)
}
