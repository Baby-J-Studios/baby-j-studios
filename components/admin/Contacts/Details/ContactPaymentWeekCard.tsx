import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PaymentWeek } from "./ContactPaymentWeekForm";

export default function ContactPaymentWeekCard({
	week,
	rate,
	amount,
	onEdit,
	onPay,
	onTimesheetChange,
}: {
	week: PaymentWeek;
	rate: string;
	amount: string;
	onEdit: (week: PaymentWeek) => void;
	onPay: (id: number) => void;
	onTimesheetChange: (id: number, file: File | undefined) => void;
}) {
	return (
		<Card size="sm">
			<CardHeader>
				<CardTitle>{week.start} – {week.end}</CardTitle>
				<Badge className={week.paid ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-800"}>{week.paid ? "Paid" : "Unpaid"}</Badge>
			</CardHeader>
			<CardContent className="space-y-4">
				<dl className="grid gap-3 sm:grid-cols-3">
					<div><dt className="text-muted-foreground">Hours worked</dt><dd>{week.hours}</dd></div>
					<div><dt className="text-muted-foreground">Hourly rate</dt><dd>{rate}</dd></div>
					<div><dt className="text-muted-foreground">Payment amount</dt><dd className="font-semibold">{amount}</dd></div>
				</dl>
				<div className="grid gap-2">
					<Label htmlFor={`timesheet-${week.id}`}>Timesheet</Label>
					<Input id={`timesheet-${week.id}`} type="file" onChange={(event) => onTimesheetChange(week.id, event.target.files?.[0])} />
					<p className="break-all text-sm text-muted-foreground">{week.timesheet ? week.timesheet.name : "No timesheet attached"}</p>
				</div>
				<div className="flex flex-wrap gap-2">
					<Button type="button" variant="outline" onClick={() => onEdit(week)}>Edit week</Button>
					{!week.paid && <Button type="button" onClick={() => onPay(week.id)}>Pay Week</Button>}
				</div>
			</CardContent>
		</Card>
	);
}
