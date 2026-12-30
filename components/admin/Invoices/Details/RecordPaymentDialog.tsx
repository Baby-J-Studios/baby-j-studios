"use client";

import { CreditCard } from "lucide-react";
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
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RecordPaymentDialog() {
	return (
		<Dialog>
			<DialogTrigger render={<Button type="button" />}>
				<CreditCard aria-hidden="true" />Record Payment
			</DialogTrigger>
			<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
				<DialogHeader>
					<DialogTitle>Record Payment</DialogTitle>
					<DialogDescription>Enter payment details. Changes will not be saved.</DialogDescription>
				</DialogHeader>
				<FieldGroup className="sm:grid sm:grid-cols-2 sm:gap-x-4">
					<Field>
						<Label htmlFor="payment-amount">Payment amount</Label>
						<div className="relative">
							<span className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" aria-hidden="true">$</span>
							<Input id="payment-amount" type="number" step="any" placeholder="0.00" className="pl-7" />
						</div>
					</Field>
					<Field>
						<Label htmlFor="payment-date">Payment date</Label>
						<Input id="payment-date" type="date" />
					</Field>
					<Field className="sm:col-span-2">
						<Label htmlFor="payment-method">Payment method</Label>
						<Input id="payment-method" placeholder="Enter payment method" />
					</Field>
					<Field className="sm:col-span-2">
						<Label htmlFor="payment-notes">Notes (optional)</Label>
						<Textarea id="payment-notes" placeholder="Enter notes" />
					</Field>
				</FieldGroup>
				<DialogFooter>
					<DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
					<Button type="button" aria-disabled="true">Record Payment</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
