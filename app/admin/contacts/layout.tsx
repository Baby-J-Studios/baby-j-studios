import { redirect } from "next/navigation";

export default function ContactsLayout() {
	// Remove this layout and restore the Contacts navigation link to re-enable the section.
	redirect("/admin");
}
