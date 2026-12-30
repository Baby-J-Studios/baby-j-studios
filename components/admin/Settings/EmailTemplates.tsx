"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialTemplates = [
	{ id: "outreach", name: "Initial Outreach", subject: "Hello from {{business_name}}", body: "Hi {{client_name}},\n\nI'd love to learn more about your project.\n\nThank you,\n{{business_name}}" },
	{ id: "follow-up", name: "Follow Up", subject: "Following up on {{project_name}}", body: "Hi {{client_name}},\n\nI'm following up about {{project_name}}.\n\nThank you,\n{{business_name}}" },
	{ id: "intake", name: "Send Intake Form", subject: "Your intake form", body: "Hi {{client_name}},\n\nPlease complete the intake form when you have a moment.\n\nThank you,\n{{business_name}}" },
	{ id: "proposal", name: "Proposal Delivery", subject: "Your proposal for {{project_name}}", body: "Hi {{client_name}},\n\nYour proposal for {{project_name}} is ready for review.\n\nThank you,\n{{business_name}}" },
	{ id: "contract", name: "Contract Delivery", subject: "Your contract for {{project_name}}", body: "Hi {{client_name}},\n\nYour contract for {{project_name}} is ready for review.\n\nThank you,\n{{business_name}}" },
	{ id: "invoice", name: "Invoice & Payment", subject: "Your invoice for {{project_name}}", body: "Hi {{client_name}},\n\nYour invoice for {{project_name}} is ready.\n\nThank you,\n{{business_name}}" },
	{ id: "reminder", name: "Payment Reminder", subject: "Payment reminder for {{project_name}}", body: "Hi {{client_name}},\n\nThis is a reminder about your invoice for {{project_name}}.\n\nThank you,\n{{business_name}}" },
	{ id: "update", name: "Project Update", subject: "An update on {{project_name}}", body: "Hi {{client_name}},\n\nHere's an update on {{project_name}}.\n\nThank you,\n{{business_name}}" },
	{ id: "complete", name: "Project Complete", subject: "{{project_name}} is complete", body: "Hi {{client_name}},\n\n{{project_name}} is complete. Thank you for working with us!\n\n{{business_name}}" },
];

export default function EmailTemplates() {
	const [templates, setTemplates] = useState(initialTemplates);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const selected = templates[selectedIndex];

	function onTemplateChange(field: "name" | "subject" | "body", value: string) {
		setTemplates((current) => current.map((template, index) => index === selectedIndex ? { ...template, [field]: value } : template));
	}

	return (
		<div className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)]">
			<Card>
				<CardHeader><CardTitle className="flex items-center gap-2"><Mail className="size-4" aria-hidden="true" />Email Templates</CardTitle></CardHeader>
				<CardContent>
					<div className="flex flex-col gap-1" aria-label="Choose an email template">
						{templates.map((template, index) => (
							<Button key={template.id} type="button" variant={index === selectedIndex ? "secondary" : "ghost"} className="h-auto justify-start whitespace-normal py-2 text-left" aria-pressed={index === selectedIndex} onClick={() => setSelectedIndex(index)}>
								{template.name || "Untitled template"}
							</Button>
						))}
					</div>
				</CardContent>
			</Card>
			<Card>
				<CardHeader>
					<CardTitle>Edit Template – {selected.name || "Untitled template"}</CardTitle>
					<p className="text-sm text-muted-foreground">Changes are available only while this page is open.</p>
				</CardHeader>
				<CardContent>
					<FieldGroup>
						<Field>
							<Label htmlFor="template-name">Template name</Label>
							<Input id="template-name" value={selected.name} onChange={(event) => onTemplateChange("name", event.target.value)} />
						</Field>
						<Field>
							<Label htmlFor="template-subject">Subject line</Label>
							<Input id="template-subject" value={selected.subject} onChange={(event) => onTemplateChange("subject", event.target.value)} />
						</Field>
						<Field>
							<Label htmlFor="template-body">Email body</Label>
							<Textarea id="template-body" className="min-h-56" value={selected.body} onChange={(event) => onTemplateChange("body", event.target.value)} />
						</Field>
						<div className="space-y-2">
							<p className="font-medium">Available template variables</p>
							<div className="flex flex-wrap gap-2">
								{["{{client_name}}", "{{business_name}}", "{{project_name}}"].map((variable) => <Badge key={variable} variant="secondary">{variable}</Badge>)}
							</div>
						</div>
					</FieldGroup>
				</CardContent>
			</Card>
		</div>
	);
}
