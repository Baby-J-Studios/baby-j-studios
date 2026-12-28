import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Plus, Trash2 } from "lucide-react";

const deliverables = [
	{ name: "Brand assets", completed: true },
	{ name: "Homepage", completed: true },
	{ name: "Completed website", completed: false },
];

export default function Deliverables() {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Deliverables</CardTitle>
				<CardAction><Button type="button" variant="outline"><Plus />Add Deliverable</Button></CardAction>
			</CardHeader>
			<CardContent>
				<ul className="divide-y">
					{deliverables.map((deliverable) => (
						<li key={deliverable.name} className="flex items-center gap-3 py-2">
							<span className="flex-1">{deliverable.name}</span>
							<Badge variant={deliverable.completed ? "secondary" : "outline"}>{deliverable.completed ? "Complete" : "Incomplete"}</Badge>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${deliverable.name}`}><Pencil /></Button>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${deliverable.name}`}><Trash2 /></Button>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
