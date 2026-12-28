import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Pencil, Plus, Trash2 } from "lucide-react";

const milestones = [
	{ name: "Contract and deposit", dueDate: "Nov 28, 2026", completed: true },
	{ name: "Design approval", dueDate: "Nov 30, 2026", completed: true },
	{ name: "Homepage development", dueDate: "Dec 1, 2026", completed: true },
	{ name: "Remaining pages", dueDate: "Dec 10, 2026", completed: false },
	{ name: "Deployment and handoff", dueDate: "Dec 18, 2026", completed: false },
];

export default function Milestones() {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Milestones <span className="text-sm font-normal">(3 of 5 complete)</span></CardTitle>
				<CardAction><Button type="button" variant="outline"><Plus />Add Milestone</Button></CardAction>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="flex items-center gap-3">
					<Progress value={60} aria-label="Milestone progress" className="flex-1" />
					<span>60%</span>
				</div>
				<ul className="divide-y">
					{milestones.map((milestone) => (
						<li key={milestone.name} className="flex flex-wrap items-center gap-3 py-2">
							<Checkbox defaultChecked={milestone.completed} aria-label={`Complete ${milestone.name}`} />
							<span className="min-w-32 flex-1">{milestone.name}</span>
							<span className="text-muted-foreground">{milestone.dueDate}</span>
							<Badge variant={milestone.completed ? "secondary" : "outline"}>{milestone.completed ? "Complete" : "Incomplete"}</Badge>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${milestone.name}`}><Pencil /></Button>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${milestone.name}`}><Trash2 /></Button>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
