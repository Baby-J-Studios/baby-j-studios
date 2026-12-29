"use client";

import { useState } from "react";
import ContactDetailHeader from "./ContactDetailHeader";
import ContactDetailTabs from "./ContactDetailTabs";
import ContactInformation from "./ContactInformation";
import ContactAbout from "./ContactAbout";
import ContactEngagement from "./ContactEngagement";

export default function ContactDetailsView() {
	const [name, setName] = useState("Sarah Wong");
	const [role, setRole] = useState("Developer");
	const [title, setTitle] = useState("Full-Stack Developer");

	return (
		<div className="space-y-5">
			<ContactDetailHeader name={name} role={role} title={title} />
			<ContactDetailTabs />
			<div className="grid items-start gap-4 lg:grid-cols-2">
				<ContactInformation />
				<div className="grid gap-4">
					<ContactAbout
						name={name}
						role={role}
						title={title}
						onNameChange={setName}
						onRoleChange={setRole}
						onTitleChange={setTitle}
					/>
					<ContactEngagement />
				</div>
			</div>
		</div>
	);
}
