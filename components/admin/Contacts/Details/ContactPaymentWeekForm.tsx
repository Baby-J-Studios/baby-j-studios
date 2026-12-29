"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type PaymentWeek = {
	id: number;
	start: string;
	end: string;
	hours: number;
	rate: number;
	paid: boolean;
	timesheet: File | null;
};

type WeekValues = Pick<PaymentWeek, "start" | "end" | "hours" | "rate">;

export default function ContactPaymentWeekForm({
	week,
	hourlyRate,
	onSave,
	onCancel,
}: {
	week: PaymentWeek | null;
	hourlyRate: string;
	onSave: (values: WeekValues) => void;
	onCancel: () => void;
}) {
	const [start, setStart] = useState(week?.start ?? "");
	const [error, setError] = useState("");

	function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		const end = form.get("end");
		const hoursValue = form.get("hours");
		const rateValue = form.get("rate");
		if (typeof hoursValue !== "string" || hoursValue === "" || typeof rateValue !== "string" || rateValue === "") {
			setError("Enter valid dates, hours, and an hourly rate.");
			return;
		}
		const hours = Number(hoursValue);
		const rate = Number(rateValue);
		const product = Math.round(hours * 100) * Math.round(rate * 100);

		if (typeof end !== "string" || !start || !end || end < start || !Number.isFinite(hours) || !Number.isFinite(rate) || hours < 0 || rate < 0 || !Number.isSafeInteger(product)) {
			setError("Enter valid dates, hours, and an hourly rate.");
			return;
		}

		onSave({ start, end, hours, rate });
	}

	return (
		<form onSubmit={onSubmit} className="space-y-4">
			<DialogHeader>
				<DialogTitle>{week ? "Edit week" : "Add week"}</DialogTitle>
				<DialogDescription>Enter the week dates, hours, and hourly rate.</DialogDescription>
			</DialogHeader>
			<div className="grid gap-4 sm:grid-cols-2">
				<div className="grid gap-2">
					<Label htmlFor="week-start">Week start</Label>
					<Input id="week-start" type="date" required value={start} onChange={(event) => setStart(event.target.value)} />
				</div>
				<div className="grid gap-2">
					<Label htmlFor="week-end">Week end</Label>
					<Input id="week-end" name="end" type="date" required min={start || undefined} defaultValue={week?.end ?? ""} />
				</div>
				<div className="grid gap-2">
					<Label htmlFor="week-hours">Hours worked</Label>
					<Input id="week-hours" name="hours" type="number" min="0" step="0.01" required defaultValue={week?.hours ?? ""} />
				</div>
				<div className="grid gap-2">
					<Label htmlFor="week-rate">Hourly rate ($)</Label>
					<Input id="week-rate" name="rate" type="number" min="0" step="0.01" required defaultValue={week?.rate ?? hourlyRate} />
				</div>
			</div>
			{error && <p role="alert" className="text-sm text-destructive">{error}</p>}
			<DialogFooter>
				<Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
				<Button type="submit">Save week</Button>
			</DialogFooter>
		</form>
	);
}
