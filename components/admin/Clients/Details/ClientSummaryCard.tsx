"use client";

import { useRef, useState, type FormEvent } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function ClientSummaryCard({
	totalProjects,
	totalValue,
	outstandingBalance,
	lastActivity,
	nextActionDescription,
	nextActionDueDate,
}: {
	totalProjects: number;
	totalValue: number;
	outstandingBalance: number;
	lastActivity: string;
	nextActionDescription?: string;
	nextActionDueDate?: string;
}) {
	const [nextAction, setNextAction] = useState(
		nextActionDescription && nextActionDueDate
			? { description: nextActionDescription, dueDate: nextActionDueDate }
			: null,
	);
	const dialogActions = useRef<{ close: () => void; unmount: () => void } | null>(null);

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const description = String(data.get("description")).trim();
		const date = String(data.get("dueDate"));
		const dueDate = new Intl.DateTimeFormat("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric",
			timeZone: "UTC",
		}).format(new Date(`${date}T00:00:00Z`));

		setNextAction({ description, dueDate });
		dialogActions.current?.close();
	}

	return (
		<section className="rounded-xl border bg-card">
			<h2 className="border-b p-4 font-semibold">Client Summary</h2>
			<dl className="divide-y px-4">
				{renderSummaryRow("Total Projects", totalProjects.toString())}
				{renderSummaryRow(
					"Lifetime Value",
					`$${totalValue.toLocaleString()}`,
				)}
				{renderSummaryRow(
					"Outstanding Balance",
					`$${outstandingBalance.toLocaleString()}`,
				)}
				{renderSummaryRow("Last Activity", lastActivity)}
			</dl>
			<div className="border-t p-4">
				<div className="flex items-center justify-between gap-3">
					<h3 className="font-semibold">Next Action</h3>
					<Dialog actionsRef={dialogActions}>
						<DialogTrigger
							aria-label="Edit next action"
							className="text-muted-foreground"
						>
							<Pencil className="size-4" aria-hidden="true" />
						</DialogTrigger>
						<DialogContent>
							<form onSubmit={handleSubmit} className="space-y-4">
								<DialogHeader>
									<DialogTitle>Edit next action</DialogTitle>
									<DialogDescription>
										Update the next action and its due date.
									</DialogDescription>
								</DialogHeader>
								<label className="block space-y-1.5 text-sm font-medium">
									Description
									<Input
										name="description"
										defaultValue={nextAction?.description ?? ""}
										pattern=".*\S.*"
										required
									/>
								</label>
								<label className="block space-y-1.5 text-sm font-medium">
									Due date
									<Input
										type="date"
										name="dueDate"
										defaultValue={
											nextAction
												? new Date(`${nextAction.dueDate} UTC`).toISOString().slice(0, 10)
												: ""
										}
										required
									/>
								</label>
								<DialogFooter>
									<DialogClose render={<Button type="button" variant="outline" />}>
										Cancel
									</DialogClose>
									<Button type="submit">Save action</Button>
								</DialogFooter>
							</form>
						</DialogContent>
					</Dialog>
				</div>
				{nextAction ? (
					<div className="mt-2">
						<p className="text-sm font-medium">{nextAction.description}</p>
						<p className="mt-1 text-sm text-muted-foreground">
							Due {nextAction.dueDate}
						</p>
					</div>
				) : (
					<p className="mt-2 text-sm text-muted-foreground">
						No next action is scheduled.
					</p>
				)}
			</div>
		</section>
	);
}

function renderSummaryRow(label: string, value: string) {
	return (
		<div className="flex items-center justify-between gap-3 py-3 text-sm">
			<dt className="text-muted-foreground">{label}</dt>
			<dd className="font-medium tabular-nums">{value}</dd>
		</div>
	);
}
