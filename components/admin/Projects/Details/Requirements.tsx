'use client';
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {useState} from "react";

const requirements = [
	{ name: "Updated branding", completed: true },
	{ name: "New website content", completed: true },
	{ name: "Contact form", completed: false },
];

export default function Requirements() {
	const [requirementList, setRequirementList] = useState(requirements);
	const [isAdding, setIsAdding] = useState(false);
	const [drafts, setDrafts] = useState([{ id: 0, value: "" }]);
	const [editingIndex, setEditingIndex] = useState<number | null>(null);

	function onAddRequirement() {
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

	function onSaveRequirements() {
		const newRequirements = drafts
			.map((draft) => draft.value.trim())
			.filter(Boolean)
			.map((name) => ({ name, completed: false }));
		setRequirementList((current) => [...current, ...newRequirements]);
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
	function removeRequirement(index: number) {
		setRequirementList((current) => current.filter((_, i) => i !== index));
	}

	function onRequirementCheckedChange(index: number, checked: boolean) {
		setRequirementList((current) =>
			current.map((requirement, i) =>
				i === index ? { ...requirement, completed: checked } : requirement
			)
		);
	}

	function editRequirement(index: number, newName: string) {
		setRequirementList((current) =>
			current.map((requirement, i) =>
				i === index ? { ...requirement, name: newName } : requirement
			)
		);
		setEditingIndex(null);
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle>Requirements</CardTitle>
				<CardAction>
					<Button
						type="button"
						variant="outline"
						onClick={isAdding ? onSaveRequirements : onAddRequirement}
						disabled={isAdding && !drafts.some((draft) => draft.value.trim())}
					>
						{!isAdding && (
							<>
								<Plus />
								Add Requirement
							</>
						)}
						{isAdding && (
							<>
								Save
							</>
						)}

					</Button>
				</CardAction>
			</CardHeader>
			<CardContent>
				<ul className="divide-y">
					{requirementList.map((requirement, index) => (
						<li key={`${index}-${requirement.name}`} className="flex items-center gap-3 py-2">
							<Checkbox
								checked={requirement.completed}
								onCheckedChange={(checked) => onRequirementCheckedChange(index, checked)}
								aria-label={`Complete ${requirement.name}`}
							/>
							<span className="flex-1">
								{editingIndex === index ? (
									<Input
										type="text"
										aria-label={`Edit ${requirement.name}`}
										defaultValue={requirement.name}
										onBlur={(e) => editRequirement(index, e.target.value)}
										onKeyDown={(e) => {
											if (e.key === "Enter") e.currentTarget.blur();
										}}
										autoFocus
									/>
								) : (
									requirement.name
								)}
							</span>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${requirement.name}`} onClick={() => setEditingIndex(index)}><Pencil /></Button>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${requirement.name}`} onClick={() => removeRequirement(index)}><Trash2 /></Button>
						</li>
					))}
					{isAdding && drafts.map((draft, index) => (
						<li key={draft.id} className="flex flex-col items-center gap-3 py-2">
							<div className="flex w-full items-center gap-3">
								<Input
									type="text"
									placeholder="Enter requirement"
									aria-label={`Requirement ${index + 1}`}
									autoFocus
									value={draft.value}
									onChange={(e) => {
										const value = e.target.value;
										setDrafts((current) => current.map((item) =>
											item.id === draft.id ? { ...item, value } : item
										));
									}}
								/>
								<Button type="button" variant="ghost" size="icon-sm" onClick={() => onRemoveInput(draft.id)} aria-label={`Remove requirement ${index + 1}`}><Trash2 /></Button>
							</div>
							{index === drafts.length - 1 && (
								<Button type="button" onClick={onAddInput} aria-label="Add another requirement input" className="self-start">Add Another</Button>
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
