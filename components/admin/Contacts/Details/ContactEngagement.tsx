"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import ContactAvailabilityBadge from "./ContactAvailabilityBadge";

export default function ContactEngagement({
	availability,
	hourlyRate,
	onAvailabilityChange,
	onHourlyRateChange,
}: {
	availability: string;
	hourlyRate: string;
	onAvailabilityChange: (availability: string) => void;
	onHourlyRateChange: (hourlyRate: string) => void;
}) {
	const [isEditing, setIsEditing] = useState(false);
	const [preferred, setPreferred] = useState("Project-Based");

	function onEditClick() {
		setIsEditing(!isEditing);
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle><h2>Engagement</h2></CardTitle>
				<CardAction>
					<Button type="button" variant={isEditing ? "outline" : "ghost"} size={isEditing ? "default" : "icon-sm"} aria-label={isEditing ? "Save engagement" : "Edit engagement"} onClick={onEditClick}>
						{isEditing ? "Save" : <Pencil aria-hidden="true" />}
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent>
				<dl className="divide-y">
					<div className="flex items-center justify-between gap-4 py-2">
						<dt>Availability</dt>
						<dd>
							{isEditing ? (
								<NativeSelect aria-label="Availability" value={availability} onChange={(event) => onAvailabilityChange(event.target.value)}>
									<NativeSelectOption value="Available">Available</NativeSelectOption>
									<NativeSelectOption value="Limited">Limited</NativeSelectOption>
									<NativeSelectOption value="Active">Active</NativeSelectOption>
								</NativeSelect>
							) : <ContactAvailabilityBadge availability={availability} />}
						</dd>
					</div>
					<div className="flex items-center justify-between gap-4 py-2">
						<dt>Rate</dt>
						<dd className="min-w-0">{isEditing ? <Input type="number" min="0" step="0.01" aria-label="Rate per hour" value={hourlyRate} onChange={(event) => onHourlyRateChange(event.target.value)} /> : hourlyRate === "" ? "Not set" : `$${hourlyRate}/hr`}</dd>
					</div>
					<div className="flex items-center justify-between gap-4 py-2">
						<dt>Preferred</dt>
						<dd className="min-w-0">{isEditing ? <Input aria-label="Preferred" value={preferred} onChange={(event) => setPreferred(event.target.value)} /> : preferred}</dd>
					</div>
				</dl>
			</CardContent>
		</Card>
	);
}
