import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Plus } from "lucide-react";

const milestones = [
	{ name: "Contract and deposit", dueDate: "Nov 28, 2026", completed: true },
	{ name: "Design approval", dueDate: "Nov 30, 2026", completed: true },
	{ name: "Homepage development", dueDate: "Dec 1, 2026", completed: true },
	{ name: "Remaining pages", dueDate: "Dec 10, 2026", completed: false },
	{ name: "Deployment and handoff", dueDate: "Dec 18, 2026", completed: false },
];

export default function ProjectOverview() {
	return (
		<div className="grid gap-4 lg:grid-cols-5">
			<Card className="lg:col-span-2">
				<CardHeader>
					<CardTitle>Project Overview</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<p>Full website redesign with updated branding, new content, and a contact form.</p>
					<dl className="divide-y">
						<div className="flex justify-between gap-4 py-2"><dt>Project Value</dt><dd>$2,500</dd></div>
						<div className="flex justify-between gap-4 py-2"><dt>Start Date</dt><dd>Nov 28, 2026</dd></div>
						<div className="flex justify-between gap-4 py-2"><dt>Due Date</dt><dd>Dec 18, 2026</dd></div>
						<div className="flex items-center justify-between gap-4 py-2"><dt>Status</dt><dd><Badge variant="secondary">In Progress</Badge></dd></div>
					</dl>
				</CardContent>
			</Card>
			<Card className="lg:col-span-3">
				<CardHeader>
					<CardTitle>Milestones <span className="text-sm font-normal">(3 of 5 complete)</span></CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="flex items-center gap-3">
						<Progress value={60} aria-label="Milestone progress" className="flex-1" />
						<span>60%</span>
					</div>
					<ul className="divide-y">
						{milestones.map((milestone) => (
							<li key={milestone.name} className="flex items-center gap-3 py-2">
								<Checkbox defaultChecked={milestone.completed} aria-label={`Complete ${milestone.name}`} />
								<span className="flex-1">{milestone.name}</span>
								<span className="text-muted-foreground">{milestone.dueDate}</span>
							</li>
						))}
					</ul>
					<div className="flex justify-center">
						<Button type="button" variant="outline"><Plus />Add Milestone</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
