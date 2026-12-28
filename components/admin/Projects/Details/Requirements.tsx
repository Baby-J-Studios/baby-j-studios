import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Circle, Pencil, Plus, Trash2 } from "lucide-react";

const requirements = [
	{ name: "Updated branding", completed: true },
	{ name: "New website content", completed: true },
	{ name: "Contact form", completed: false },
];

export default function Requirements() {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Requirements</CardTitle>
				<CardAction><Button type="button" variant="outline"><Plus />Add Requirement</Button></CardAction>
			</CardHeader>
			<CardContent>
				<ul className="divide-y">
					{requirements.map((requirement) => (
						<li key={requirement.name} className="flex items-center gap-3 py-2">
							{requirement.completed ? <CheckCircle2 className="size-4 shrink-0 text-emerald-600" aria-label="Complete" /> : <Circle className="size-4 shrink-0 text-muted-foreground" aria-label="Incomplete" />}
							<span className="flex-1">{requirement.name}</span>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${requirement.name}`}><Pencil /></Button>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${requirement.name}`}><Trash2 /></Button>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
