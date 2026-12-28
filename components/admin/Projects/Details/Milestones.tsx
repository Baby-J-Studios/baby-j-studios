"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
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
	const [milestoneList, setMilestoneList] = useState(() =>
		milestones.map((milestone, index) => ({ ...milestone, id: index }))
	);
	const [isAdding, setIsAdding] = useState(false);
	const [drafts, setDrafts] = useState([{ id: 0, value: "" }]);
	const [editingId, setEditingId] = useState<number | null>(null);

	function onAddMilestone() {
		setIsAdding(true);
	}

	function onAddInput() {
		setDrafts((current) => [
			...current,
			{ id: (current[current.length - 1]?.id ?? -1) + 1, value: "" },
		]);
	}

	function onCancel() {
		setIsAdding(false);
		setDrafts([{ id: 0, value: "" }]);
	}

	function onSaveMilestones() {
		const names = drafts.map((draft) => draft.value.trim()).filter(Boolean);
		setMilestoneList((current) => {
			const nextId = (current[current.length - 1]?.id ?? -1) + 1;
			return [
				...current,
				...names.map((name, index) => ({
					id: nextId + index,
					name,
					dueDate: "",
					completed: false,
				})),
			];
		});
		onCancel();
	}

	function onRemoveInput(id: number) {
		const remaining = drafts.filter((draft) => draft.id !== id);
		if (remaining.length === 0) {
			onCancel();
		} else {
			setDrafts(remaining);
		}
	}

	function onDeleteMilestone(id: number) {
		setMilestoneList((current) => current.filter((milestone) => milestone.id !== id));
	}

	function onMilestoneCheckedChange(id: number, checked: boolean) {
		setMilestoneList((current) =>
			current.map((milestone) =>
				milestone.id === id ? { ...milestone, completed: checked } : milestone
			)
		);
	}

	function onSaveEdit(id: number, newName: string) {
		setMilestoneList((current) =>
			current.map((milestone) =>
				milestone.id === id ? { ...milestone, name: newName } : milestone
			)
		);
		setEditingId(null);
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle>Milestones <span className="text-sm font-normal">(3 of 5 complete)</span></CardTitle>
				<CardAction>
					<Button
						type="button"
						variant="outline"
						onClick={isAdding ? onSaveMilestones : onAddMilestone}
						disabled={isAdding && !drafts.some((draft) => draft.value.trim())}
					>
						{isAdding ? "Save" : <><Plus />Add Milestone</>}
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="flex items-center gap-3">
					<Progress value={60} aria-label="Milestone progress" className="flex-1" />
					<span>60%</span>
				</div>
				<ul className="divide-y">
					{milestoneList.map((milestone) => (
						<li key={milestone.id} className="flex flex-wrap items-center gap-3 py-2">
							<Checkbox
								checked={milestone.completed}
								onCheckedChange={(checked) => onMilestoneCheckedChange(milestone.id, checked)}
								aria-label={`Complete ${milestone.name}`}
							/>
							<span className="min-w-32 flex-1">
								{editingId === milestone.id ? (
									<Input
										type="text"
										aria-label={`Edit ${milestone.name}`}
										defaultValue={milestone.name}
										onBlur={(e) => onSaveEdit(milestone.id, e.target.value)}
										onKeyDown={(e) => {
											if (e.key === "Enter") e.currentTarget.blur();
										}}
										autoFocus
									/>
								) : (
									milestone.name
								)}
							</span>
							<span className="text-muted-foreground">{milestone.dueDate}</span>
							<Badge variant={milestone.completed ? "secondary" : "outline"}>{milestone.completed ? "Complete" : "Incomplete"}</Badge>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${milestone.name}`} onClick={() => setEditingId(milestone.id)}><Pencil /></Button>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${milestone.name}`} onClick={() => onDeleteMilestone(milestone.id)}><Trash2 /></Button>
						</li>
					))}
					{isAdding && drafts.map((draft, index) => (
						<li key={draft.id} className="flex flex-col items-center gap-3 py-2">
							<div className="flex w-full items-center gap-3">
								<Input
									type="text"
									placeholder="Enter milestone"
									aria-label={`Milestone ${index + 1}`}
									autoFocus
									value={draft.value}
									onChange={(e) => {
										const value = e.target.value;
										setDrafts((current) => current.map((item) =>
											item.id === draft.id ? { ...item, value } : item
										));
									}}
								/>
								<Button type="button" variant="ghost" size="icon-sm" onClick={() => onRemoveInput(draft.id)} aria-label={`Remove milestone ${index + 1}`}><Trash2 /></Button>
							</div>
							{index === drafts.length - 1 && (
								<Button type="button" onClick={onAddInput} aria-label="Add another milestone input" className="self-start">Add Another</Button>
							)}
						</li>
					))}
					{isAdding && (
						<li className="py-2">
							<Button type="button" onClick={onCancel}>Cancel</Button>
						</li>
					)}
				</ul>
			</CardContent>
		</Card>
	);
}
