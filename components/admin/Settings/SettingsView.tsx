"use client";

import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EmailTemplates from "./EmailTemplates";
import Pricing from "./Pricing";
import InternalDocuments from "./InternalDocuments";
import SettingsPlaceholder from "./SettingsPlaceholder";

const tabs = [
	{ value: "general", label: "General" },
	{ value: "email", label: "Email Templates" },
	{ value: "branding", label: "Branding" },
	{ value: "pricing", label: "Pricing" },
	{ value: "documents", label: "Internal Documents & Policies" },
	{ value: "intake", label: "Intake Form" },
	{ value: "automation", label: "Automation" },
];

export default function SettingsView() {
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold">Settings</h1>
					<p className="text-muted-foreground">Manage business settings, email templates, pricing, and internal policies.</p>
				</div>
				<Button type="button" aria-disabled="true"><Save aria-hidden="true" />Save Changes</Button>
			</div>
			<Tabs defaultValue="email" className="gap-4">
				<TabsList aria-label="Settings sections" className="h-auto w-full justify-start gap-1 overflow-x-auto bg-transparent p-0">
					{tabs.map((tab) => (
						<TabsTrigger key={tab.value} value={tab.value} className="h-auto flex-none rounded-full bg-muted px-4 py-2 data-active:bg-primary/10 data-active:text-primary data-active:shadow-none">
							{tab.label}
						</TabsTrigger>
					))}
				</TabsList>
				<TabsContent value="general"><SettingsPlaceholder title="General" /></TabsContent>
				<TabsContent value="email" keepMounted><EmailTemplates /></TabsContent>
				<TabsContent value="branding"><SettingsPlaceholder title="Branding" /></TabsContent>
				<TabsContent value="pricing" keepMounted><Pricing /></TabsContent>
				<TabsContent value="documents" keepMounted><InternalDocuments /></TabsContent>
				<TabsContent value="intake"><SettingsPlaceholder title="Intake Form" /></TabsContent>
				<TabsContent value="automation"><SettingsPlaceholder title="Automation" /></TabsContent>
			</Tabs>
		</div>
	);
}
