import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

type ContactsToolbarProps = {
	search: string;
	role: string;
	availability: string;
	roles: string[];
	availabilityOptions: string[];
	onSearchChange: (value: string) => void;
	onRoleChange: (value: string) => void;
	onAvailabilityChange: (value: string) => void;
};

export default function ContactsToolbar({
	search,
	role,
	availability,
	roles,
	availabilityOptions,
	onSearchChange,
	onRoleChange,
	onAvailabilityChange,
}: ContactsToolbarProps) {
	return (
		<div className="space-y-3">
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div className="relative w-full sm:max-w-sm">
					<Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
					<Input
						aria-label="Search contacts"
						placeholder="Search contacts..."
						className="bg-card pl-8"
						value={search}
						onChange={(event) => onSearchChange(event.target.value)}
					/>
				</div>
				<div className="flex flex-wrap gap-2">
					<NativeSelect aria-label="Filter contacts by role" value={role} onChange={(event) => onRoleChange(event.target.value)}>
						<NativeSelectOption value="all">Role: All</NativeSelectOption>
						{roles.map((option) => (
							<NativeSelectOption key={option} value={option}>{option}</NativeSelectOption>
						))}
					</NativeSelect>
					<NativeSelect aria-label="Filter contacts by availability" value={availability} onChange={(event) => onAvailabilityChange(event.target.value)}>
						<NativeSelectOption value="all">Availability: All</NativeSelectOption>
						{availabilityOptions.map((option) => (
							<NativeSelectOption key={option} value={option}>{option}</NativeSelectOption>
						))}
					</NativeSelect>
				</div>
			</div>
		</div>
	);
}
