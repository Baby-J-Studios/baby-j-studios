import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function ContactsToolbar() {
	return (
		<div className="space-y-3">
			
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div className="relative w-full sm:max-w-sm">
					<Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
					<Input aria-label="Search contacts" placeholder="Search contacts..." className="bg-card pl-8" />
				</div>
				<div className="flex flex-wrap gap-2">
					<NativeSelect aria-label="Filter contacts by role">
						<NativeSelectOption value="all">Role: All</NativeSelectOption>
					</NativeSelect>
					<NativeSelect aria-label="Filter contacts by availability">
						<NativeSelectOption value="all">Availability: All</NativeSelectOption>
					</NativeSelect>
				</div>
			</div>
		</div>
	);
}
