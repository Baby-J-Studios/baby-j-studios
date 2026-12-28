"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Pencil, Plus, Trash2 } from "lucide-react";

const deliverables = [
	{ name: "Brand assets", completed: true },
	{ name: "Homepage", completed: true },
	{ name: "Completed website", completed: false },
];

export default function Deliverables() {
	const [deliverableList, setDeliverableList] = useState(deliverables);
	const [isAdding, setIsAdding] = useState(false);
	const [drafts, setDrafts] = useState([{ id: 0, value: "" }]);
	const [editingIndex, setEditingIndex] = useState<number | null>(null);

	function onAddDeliverable() {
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

	function onSaveDeliverables() {
		const newDeliverables = drafts
			.map((draft) => draft.value.trim())
			.filter(Boolean)
			.map((name) => ({ name, completed: false }));
		setDeliverableList((current) => [...current, ...newDeliverables]);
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

	function onDeleteDeliverable(index: number) {
		setDeliverableList((current) => current.filter((_, i) => i !== index));
	}

	function onDeliverableCheckedChange(index: number, checked: boolean) {
		setDeliverableList((current) =>
			current.map((deliverable, i) =>
				i === index ? { ...deliverable, completed: checked } : deliverable
			)
		);
	}

	function onSaveEdit(index: number, newName: string) {
		setDeliverableList((current) =>
			current.map((deliverable, i) =>
				i === index ? { ...deliverable, name: newName } : deliverable
			)
		);
		setEditingIndex(null);
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle>Deliverables</CardTitle>
				<CardAction>
					<Button
						type="button"
						variant="outline"
						onClick={isAdding ? onSaveDeliverables : onAddDeliverable}
						disabled={isAdding && !drafts.some((draft) => draft.value.trim())}
					>
						{isAdding ? "Save" : <><Plus />Add Deliverable</>}
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent>
				<ul className="divide-y">
					{deliverableList.map((deliverable, index) => (
						<li key={`${index}-${deliverable.name}`} className="flex items-center gap-3 py-2">
							<Checkbox
								checked={deliverable.completed}
								onCheckedChange={(checked) => onDeliverableCheckedChange(index, checked)}
								aria-label={`Complete ${deliverable.name}`}
							/>
							<span className="flex-1">
								{editingIndex === index ? (
									<Input
										type="text"
										aria-label={`Edit ${deliverable.name}`}
										defaultValue={deliverable.name}
										onBlur={(e) => onSaveEdit(index, e.target.value)}
										onKeyDown={(e) => {
											if (e.key === "Enter") e.currentTarget.blur();
										}}
										autoFocus
									/>
								) : (
									deliverable.name
								)}
							</span>
							<Badge variant={deliverable.completed ? "secondary" : "outline"}>{deliverable.completed ? "Complete" : "Incomplete"}</Badge>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${deliverable.name}`} onClick={() => setEditingIndex(index)}><Pencil /></Button>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${deliverable.name}`} onClick={() => onDeleteDeliverable(index)}><Trash2 /></Button>
						</li>
					))}
					{isAdding && drafts.map((draft, index) => (
						<li key={draft.id} className="flex flex-col items-center gap-3 py-2">
							<div className="flex w-full items-center gap-3">
								<Input
									type="text"
									placeholder="Enter deliverable"
									aria-label={`Deliverable ${index + 1}`}
									autoFocus
									value={draft.value}
									onChange={(e) => {
										const value = e.target.value;
										setDrafts((current) => current.map((item) =>
											item.id === draft.id ? { ...item, value } : item
										));
									}}
								/>
								<Button type="button" variant="ghost" size="icon-sm" onClick={() => onRemoveInput(draft.id)} aria-label={`Remove deliverable ${index + 1}`}><Trash2 /></Button>
							</div>
							{index === drafts.length - 1 && (
								<Button type="button" onClick={onAddInput} aria-label="Add another deliverable input" className="self-start">Add Another</Button>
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
