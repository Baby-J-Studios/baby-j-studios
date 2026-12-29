'use client';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link as LinkIcon, Mail, MapPin, Pencil, Phone } from "lucide-react";
import { useState } from "react";

export default function ContactInformation() {
	const [isEditing, setIsEditing] = useState(false);
	const [email, setEmail] = useState("sarahwong.dev@gmail.com");
	const [phone, setPhone] = useState("(415) 555-0199");
	const [location, setLocation] = useState("Remote (US)");
	const [skills, setSkills] = useState("Next.js, TypeScript, UI/UX, Backend, Project-Based");
	
	function handleEditClick() {
		setIsEditing(!isEditing);
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle><h2>Contact Information</h2></CardTitle>
				<CardAction>
					<Button type="button" variant={isEditing ? "outline" : "ghost"} className='p-2' aria-label="Edit contact information" onClick={() => handleEditClick()}>
						{isEditing ? "Save" : <Pencil aria-hidden="true" />}
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent className="space-y-4">
				<ul className="space-y-3">
					<li className="flex items-center gap-3">
						<Mail className="size-4 shrink-0" aria-hidden="true" />
						{isEditing ? <Input type="text" aria-label="Email" defaultValue={email} onChange={(e) => setEmail(e.target.value)} /> : <span className="break-all">{email}</span>}
					</li>
					<li className="flex items-center gap-3">
						<Phone className="size-4 shrink-0" aria-hidden="true" />
						{isEditing ? <Input type="text" aria-label="Phone" defaultValue={phone} onChange={(e) => setPhone(e.target.value)} /> : <span>{phone}</span>}
					</li>
					<li className="flex items-center gap-3">
						<MapPin className="size-4 shrink-0" aria-hidden="true" />
						{isEditing ? <Input type="text" aria-label="Location" defaultValue={location} onChange={(e) => setLocation(e.target.value)} /> : <span>{location}</span>}
					</li>
				</ul>
				{isEditing ? (
					<Textarea aria-label="Skills, separated by commas" defaultValue={skills} onChange={(e) => setSkills(e.target.value)} />
				) : (
					<div className="flex flex-wrap gap-2">
						{skills.split(", ").map((skill) => (
							<Badge key={skill} variant="secondary">{skill}</Badge>
						))}
					</div>
				)}
			</CardContent>
		</Card>
	);
}
