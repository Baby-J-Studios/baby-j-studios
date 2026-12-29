import ContactDetailHeader from "@/components/admin/Contacts/Details/ContactDetailHeader";
import ContactDetailTabs from "@/components/admin/Contacts/Details/ContactDetailTabs";
import ContactInformation from "@/components/admin/Contacts/Details/ContactInformation";
import ContactAbout from "@/components/admin/Contacts/Details/ContactAbout";
import ContactEngagement from "@/components/admin/Contacts/Details/ContactEngagement";

export default function AdminContactPage() {
	return (
		<div className="space-y-5">
			<ContactDetailHeader />
			<ContactDetailTabs />
			<div className="grid items-start gap-4 lg:grid-cols-2">
				<ContactInformation />
				<div className="grid gap-4">
					<ContactAbout />
					<ContactEngagement />
				</div>
			</div>
		</div>
	);
}
