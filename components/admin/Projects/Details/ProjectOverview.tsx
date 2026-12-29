"use client";

import { useState } from "react";
import { format, isValid, parseISO } from "date-fns";
import { Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

const milestones = [
	{ name: "Contract and deposit", dueDate: "Nov 28, 2026", completed: true },
	{ name: "Design approval", dueDate: "Nov 30, 2026", completed: true },
	{ name: "Homepage development", dueDate: "Dec 1, 2026", completed: true },
	{ name: "Remaining pages", dueDate: "Dec 10, 2026", completed: false },
	{ name: "Deployment and handoff", dueDate: "Dec 18, 2026", completed: false },
];

export function formatProjectDate(date: string) {
	if (!date) return "Not set";
	const parsedDate = parseISO(date);
	return isValid(parsedDate) ? format(parsedDate, "MMM d, yyyy") : "Invalid date";
}

export default function ProjectOverview({
	projectName,
	startDate,
	dueDate,
	status,
	onProjectNameChange,
	onStartDateChange,
	onDueDateChange,
	onStatusChange,
}: {
	projectName: string;
	startDate: string;
	dueDate: string;
	status: string;
	onProjectNameChange: (name: string) => void;
	onStartDateChange: (date: string) => void;
	onDueDateChange: (date: string) => void;
	onStatusChange: (status: string) => void;
}) {
	const [isEditing, setIsEditing] = useState(false);
	const [description, setDescription] = useState("Full website redesign with updated branding, new content, and a contact form.");
	const [value, setValue] = useState("$2,500");

	function onEditClick() {
		setIsEditing(!isEditing);
	}

	return (
		<div className="grid gap-4 lg:grid-cols-5">
			<Card className="lg:col-span-2">
				<CardHeader>
					<CardTitle>Project Overview</CardTitle>
					<CardAction>
						<Button type="button" variant={isEditing ? "outline" : "ghost"} size={isEditing ? "default" : "icon-sm"} aria-label={isEditing ? "Save project overview" : "Edit project overview"} onClick={onEditClick}>
							{isEditing ? "Save" : <Pencil aria-hidden="true" />}
						</Button>
					</CardAction>
				</CardHeader>
				<CardContent className="space-y-4">
					{isEditing ? <Textarea aria-label="Project description" value={description} onChange={(event) => setDescription(event.target.value)} /> : <p>{description}</p>}
					<dl className="divide-y">
						{isEditing && <div className="flex items-center justify-between gap-4 py-2"><dt>Project Name</dt><dd className="min-w-0"><Input aria-label="Project name" value={projectName} onChange={(event) => onProjectNameChange(event.target.value)} /></dd></div>}
						<div className="flex items-center justify-between gap-4 py-2"><dt>Project Value</dt><dd className="min-w-0">{isEditing ? <Input aria-label="Project value" value={value} onChange={(event) => setValue(event.target.value)} /> : value}</dd></div>
						<div className="flex items-center justify-between gap-4 py-2"><dt>Start Date</dt><dd className="min-w-0">{isEditing ? <Input type="date" aria-label="Start date" value={startDate} onChange={(event) => onStartDateChange(event.target.value)} /> : formatProjectDate(startDate)}</dd></div>
						<div className="flex items-center justify-between gap-4 py-2"><dt>Due Date</dt><dd className="min-w-0">{isEditing ? <Input type="date" aria-label="Due date" value={dueDate} onChange={(event) => onDueDateChange(event.target.value)} /> : formatProjectDate(dueDate)}</dd></div>
						<div className="flex items-center justify-between gap-4 py-2"><dt>Status</dt><dd>{isEditing ? (
							<NativeSelect aria-label="Status" value={status} onChange={(event) => onStatusChange(event.target.value)}>
								<NativeSelectOption value="Planned">Planned</NativeSelectOption>
								<NativeSelectOption value="In Progress">In Progress</NativeSelectOption>
								<NativeSelectOption value="Awaiting Client">Awaiting Client</NativeSelectOption>
								<NativeSelectOption value="On Hold">On Hold</NativeSelectOption>
								<NativeSelectOption value="Completed">Completed</NativeSelectOption>
								<NativeSelectOption value="Cancelled">Cancelled</NativeSelectOption>
							</NativeSelect>
						) : <Badge variant="secondary">{status}</Badge>}</dd></div>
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
				</CardContent>
			</Card>
		</div>
	);
}
