import ContactsView from "@/components/admin/Contacts/ContactsView";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";

export default function AdminContactsPage() {
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold">Contacts</h1>
					<p className="text-muted-foreground">Your network of trusted contractors, collaborators, and referral partners.</p>
				</div>
				<Dialog>
					<DialogTrigger>
						<Button type="button"><Plus aria-hidden="true" />Add Contact</Button>
					</DialogTrigger>
					<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
						<DialogTitle>Add Contact</DialogTitle>
						<FieldGroup className="sm:grid sm:grid-cols-2 sm:gap-x-4">
							<Field>
								<Label htmlFor="contact-name">Name</Label>
								<Input id="contact-name" placeholder="John Doe" />
							</Field>
							<Field>
								<Label htmlFor="contact-email">Email</Label>
								<Input id="contact-email" type="email" placeholder="john.doe@example.com" />
							</Field>
							<Field>
								<Label htmlFor="contact-title">Title</Label>
								<Input id="contact-title" placeholder="e.g. UI/UX Designer" />
							</Field>
							<Field>
								<Label htmlFor="contact-availability">Availability</Label>
								<NativeSelect id="contact-availability" defaultValue="">
									<NativeSelectOption value="" disabled>Select availability</NativeSelectOption>
									<NativeSelectOption value="Available">Available</NativeSelectOption>
									<NativeSelectOption value="Limited">Limited</NativeSelectOption>
									<NativeSelectOption value="Active">Active</NativeSelectOption>
								</NativeSelect>
							</Field>
							<Field>
								<Label htmlFor="contact-rate">Rate per hour</Label>
								<Input id="contact-rate" type="number" step="any" placeholder="e.g. 75" />
							</Field>
							<Field className="sm:col-span-2">
								<Label htmlFor="contact-about">About</Label>
								<Textarea id="contact-about" placeholder="Tell us about this contact" />
							</Field>
							<Field className="sm:col-span-2">
								<Label htmlFor="contact-skills">Skills</Label>
								<Textarea id="contact-skills" placeholder="e.g. Design, Branding, Figma" />
								<p className="text-sm text-muted-foreground">Separate skills with commas.</p>
							</Field>
						</FieldGroup>
					</DialogContent>
				</Dialog>
			</div>
			<ContactsView />
		</div>
	);
}
