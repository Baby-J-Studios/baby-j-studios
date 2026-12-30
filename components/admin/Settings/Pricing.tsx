"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const initialPricing = [
	{ service: "Landing Page", minimum: "550", maximum: "825", notes: "" },
	{ service: "Small Business Site", minimum: "1500", maximum: "2200", notes: "" },
	{ service: "Larger Site", minimum: "2500", maximum: "4000", notes: "" },
	{ service: "Custom Web App", minimum: "4000", maximum: "", notes: "" },
	{ service: "Monthly Maintenance", minimum: "150", maximum: "300", notes: "" },
];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 });

export default function Pricing() {
	const [pricing, setPricing] = useState(initialPricing);
	const [editing, setEditing] = useState(false);

	function onPricingChange(index: number, field: "service" | "minimum" | "maximum" | "notes", value: string) {
		setPricing((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item));
	}

	return (
		<Card>
			<CardHeader className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<CardTitle>Pricing</CardTitle>
					<p className="mt-1 text-sm text-muted-foreground">Internal guidelines only; these are not fixed prices.</p>
				</div>
				<Button type="button" variant="outline" onClick={() => setEditing((current) => !current)}>
					<Pencil aria-hidden="true" />{editing ? "Done" : "Edit Pricing"}
				</Button>
			</CardHeader>
			<CardContent>
				<Table aria-label="Internal pricing guidelines">
					<TableHeader><TableRow><TableHead>Service</TableHead><TableHead>Minimum</TableHead><TableHead>Maximum</TableHead><TableHead>Internal notes</TableHead></TableRow></TableHeader>
					<TableBody>
						{pricing.map((item, index) => (
							<TableRow key={index}>
								<TableCell>{editing ? <Input aria-label={`Service for row ${index + 1}`} value={item.service} onChange={(event) => onPricingChange(index, "service", event.target.value)} /> : item.service}</TableCell>
								<TableCell>{editing ? <Input aria-label={`Minimum price for ${item.service}`} type="number" step="any" value={item.minimum} onChange={(event) => onPricingChange(index, "minimum", event.target.value)} /> : item.minimum === "" ? "—" : currency.format(Number(item.minimum))}</TableCell>
								<TableCell>{editing ? <Input aria-label={`Maximum price for ${item.service}`} type="number" step="any" placeholder="No maximum" value={item.maximum} onChange={(event) => onPricingChange(index, "maximum", event.target.value)} /> : item.maximum === "" ? "No maximum" : currency.format(Number(item.maximum))}</TableCell>
								<TableCell>{editing ? <Input aria-label={`Internal notes for ${item.service}`} placeholder="Optional notes" value={item.notes} onChange={(event) => onPricingChange(index, "notes", event.target.value)} /> : item.notes || "—"}</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
