"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ContactPaymentWeekCard from "./ContactPaymentWeekCard";
import ContactPaymentWeekForm, { type PaymentWeek } from "./ContactPaymentWeekForm";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function amountInCents(week: PaymentWeek) {
	return Math.round((Math.round(week.hours * 100) * Math.round(week.rate * 100)) / 100);
}

export default function ContactPayments({
	hourlyRate,
	onHourlyRateChange,
}: {
	hourlyRate: string;
	onHourlyRateChange: (hourlyRate: string) => void;
}) {
	const [weeks, setWeeks] = useState<PaymentWeek[]>([
		{ id: 1, start: "2026-11-02", end: "2026-11-08", hours: 10, rate: 85, paid: true, timesheet: null },
		{ id: 2, start: "2026-11-09", end: "2026-11-15", hours: 12, rate: 85, paid: false, timesheet: null },
	]);
	const nextId = useRef(3);
	const [editingWeek, setEditingWeek] = useState<PaymentWeek | null | undefined>(undefined);
	const [payingWeekId, setPayingWeekId] = useState<number | null>(null);
	const outstanding = weeks.filter((week) => !week.paid).reduce((total, week) => total + amountInCents(week), 0);
	const paid = weeks.filter((week) => week.paid).reduce((total, week) => total + amountInCents(week), 0);
	const payingWeek = weeks.find((week) => week.id === payingWeekId);

	function onSaveWeek(values: Pick<PaymentWeek, "start" | "end" | "hours" | "rate">) {
		if (editingWeek === undefined) throw new Error("Cannot save a week when the editor is closed.");
		if (editingWeek === null) {
			const id = nextId.current++;
			setWeeks((current) => [...current, { ...values, id, paid: false, timesheet: null }]);
		} else {
			setWeeks((current) => current.map((week) => week.id === editingWeek.id ? { ...week, ...values } : week));
		}
		setEditingWeek(undefined);
	}

	function onCancelWeek() {
		setEditingWeek(undefined);
	}

	function onTimesheetChange(id: number, file: File | undefined) {
		if (file) setWeeks((current) => current.map((week) => week.id === id ? { ...week, timesheet: file } : week));
	}

	function onConfirmPayment() {
		setWeeks((current) => current.map((week) => week.id === payingWeekId ? { ...week, paid: true } : week));
		setPayingWeekId(null);
	}

	return (
		<div className="space-y-5">
			<p className="text-sm text-muted-foreground">Example data only. Changes and files are kept locally until refresh; no payment is processed.</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<Card size="sm">
					<CardHeader><CardTitle><Label htmlFor="payment-hourly-rate">Hourly rate ($)</Label></CardTitle></CardHeader>
					<CardContent>
						<Input id="payment-hourly-rate" type="number" min="0" step="0.01" value={hourlyRate} onChange={(event) => onHourlyRateChange(event.target.value)} />
						<p className="mt-2 text-xs text-muted-foreground">Used as the default for new weeks.</p>
					</CardContent>
				</Card>
				<Card size="sm"><CardHeader><CardTitle>Total outstanding</CardTitle></CardHeader><CardContent className="text-xl font-semibold">{currency.format(outstanding / 100)}</CardContent></Card>
				<Card size="sm"><CardHeader><CardTitle>Total payments made</CardTitle></CardHeader><CardContent className="text-xl font-semibold">{currency.format(paid / 100)}</CardContent></Card>
			</div>
			<div className="flex items-center justify-between gap-4">
				<h2 className="font-semibold">Weekly records</h2>
				<Button type="button" onClick={() => setEditingWeek(null)}><Plus aria-hidden="true" />Add Week</Button>
			</div>
			<div className="grid gap-4">
				{weeks.map((week) => (
					<ContactPaymentWeekCard
						key={week.id}
						week={week}
						rate={currency.format(week.rate)}
						amount={currency.format(amountInCents(week) / 100)}
						onEdit={setEditingWeek}
						onPay={setPayingWeekId}
						onTimesheetChange={onTimesheetChange}
					/>
				))}
			</div>
			<Dialog open={editingWeek !== undefined} onOpenChange={(open) => { if (!open) onCancelWeek(); }}>
				<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
					{editingWeek !== undefined && <ContactPaymentWeekForm week={editingWeek} hourlyRate={hourlyRate} onSave={onSaveWeek} onCancel={onCancelWeek} />}
				</DialogContent>
			</Dialog>
			<AlertDialog open={payingWeekId !== null} onOpenChange={(open) => { if (!open) setPayingWeekId(null); }}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Mark week as paid?</AlertDialogTitle>
						<AlertDialogDescription>
							{payingWeek && `${payingWeek.start} – ${payingWeek.end}: ${currency.format(amountInCents(payingWeek) / 100)}. `}
							This only updates the local record; no payment is processed.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction type="button" onClick={onConfirmPayment}>Mark as paid</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	);
}
