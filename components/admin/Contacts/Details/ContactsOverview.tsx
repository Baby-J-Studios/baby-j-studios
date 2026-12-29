import ContactAbout from "./ContactAbout";
import ContactEngagement from "./ContactEngagement";
import ContactInformation from "./ContactInformation";

export default function ContactsOverview({
	name,
	role,
	title,
	availability,
	onNameChange,
	onRoleChange,
	onTitleChange,
	onAvailabilityChange,
}: {
	name: string;
	role: string;
	title: string;
	availability: string;
	onNameChange: (name: string) => void;
	onRoleChange: (role: string) => void;
	onTitleChange: (title: string) => void;
	onAvailabilityChange: (availability: string) => void;
}) {
	return (
		<div className="grid items-start gap-4 lg:grid-cols-2">
			<ContactInformation />
			<div className="grid gap-4">
				<ContactAbout
					name={name}
					role={role}
					title={title}
					onNameChange={onNameChange}
					onRoleChange={onRoleChange}
					onTitleChange={onTitleChange}
				/>
				<ContactEngagement availability={availability} onAvailabilityChange={onAvailabilityChange} />
			</div>
		</div>
	);
}