"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactAbout({
	name,
	role,
	title,
	onNameChange,
	onRoleChange,
	onTitleChange,
}: {
	name: string;
	role: string;
	title: string;
	onNameChange: (name: string) => void;
	onRoleChange: (role: string) => void;
	onTitleChange: (title: string) => void;
}) {
	const [isEditing, setIsEditing] = useState(false);
	const [about, setAbout] = useState("Full-stack developer with 6+ years of experience in web applications, React/Next.js, and API development. Great collaborator and communicates clearly.");

	function onEditClick() {
		setIsEditing(!isEditing);
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle><h2>About</h2></CardTitle>
				<CardAction>
					<Button type="button" variant={isEditing ? "outline" : "ghost"} size={isEditing ? "default" : "icon-sm"} aria-label={isEditing ? "Save about" : "Edit about"} onClick={onEditClick}>
						{isEditing ? "Save" : <Pencil aria-hidden="true" />}
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent>
				{isEditing ? (
					<div className="grid gap-3">
						<div className="grid gap-2">
							<Label htmlFor="about-name">Name</Label>
							<Input id="about-name" value={name} onChange={(event) => onNameChange(event.target.value)} />
						</div>
						<div className="grid gap-2">
							<Label htmlFor="about-role">Role</Label>
							<Input id="about-role" value={role} onChange={(event) => onRoleChange(event.target.value)} />
						</div>
						<div className="grid gap-2">
							<Label htmlFor="about-title">Title</Label>
							<Input id="about-title" value={title} onChange={(event) => onTitleChange(event.target.value)} />
						</div>
						<div className="grid gap-2">
							<Label htmlFor="about-description">About</Label>
							<Textarea id="about-description" value={about} onChange={(event) => setAbout(event.target.value)} />
						</div>
					</div>
				) : <p>{about}</p>}
			</CardContent>
		</Card>
	);
}
