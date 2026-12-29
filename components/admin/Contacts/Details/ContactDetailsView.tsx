"use client";

import { useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import ContactDetailHeader from "./ContactDetailHeader";
import ContactDetailTabs from "./ContactDetailTabs";
import ContactNotes from "./ContactNotes";
import ContactPastProjects from "./ContactPastProjects";
import ContactPayments from "./ContactPayments";
import ContactsOverview from "./ContactsOverview";

export default function ContactDetailsView() {
	const [name, setName] = useState("Sarah Wong");
	const [role, setRole] = useState("Developer");
	const [title, setTitle] = useState("Full-Stack Developer");
	const [availability, setAvailability] = useState("Available");
	const [hourlyRate, setHourlyRate] = useState("85");
	const [selectedTab, setSelectedTab] = useState("overview");

	return (
		<div className="space-y-5">
			<ContactDetailHeader name={name} role={role} title={title} availability={availability} />
			<ContactDetailTabs selectedTab={selectedTab} onTabChange={setSelectedTab}>
				<TabsContent value="overview" keepMounted className="mt-4">
					<ContactsOverview
						name={name}
						role={role}
						title={title}
						availability={availability}
						hourlyRate={hourlyRate}
						onNameChange={setName}
						onRoleChange={setRole}
						onTitleChange={setTitle}
						onAvailabilityChange={setAvailability}
						onHourlyRateChange={setHourlyRate}
					/>
				</TabsContent>
				<TabsContent value="projects" className="mt-4">
					<ContactPastProjects />
				</TabsContent>
				<TabsContent value="notes" className="mt-4">
					<ContactNotes />
				</TabsContent>
				<TabsContent value="payments" keepMounted className="mt-4">
					<ContactPayments hourlyRate={hourlyRate} onHourlyRateChange={setHourlyRate} />
				</TabsContent>
			</ContactDetailTabs>
		</div>
	);
}
