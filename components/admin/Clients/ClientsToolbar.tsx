import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";

export default function ClientsToolbar() {
	return (
		<div className="flex flex-col gap-3 border-b p-3 lg:flex-row lg:items-center lg:justify-between">
			<div className="relative w-full lg:max-w-sm">
				<Search
					className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<Input
					placeholder="Search clients..."
					className="pl-8"
					aria-label="Search clients"
				/>
			</div>
			<div className="flex flex-wrap items-center gap-2">
				<NativeSelect
					defaultValue="All"
					aria-label="Filter clients by status"
				>
					<NativeSelectOption value="All">Status: All</NativeSelectOption>
					<NativeSelectOption value="Active">Status: Active</NativeSelectOption>
					<NativeSelectOption value="Inactive">Status: Inactive</NativeSelectOption>
					<NativeSelectOption value="On Hold">Status: On Hold</NativeSelectOption>
					<NativeSelectOption value="Former">Status: Former</NativeSelectOption>
				</NativeSelect>
				<NativeSelect
					defaultValue="name"
					aria-label="Sort clients"
				>
					<NativeSelectOption value="name">Sort: Name</NativeSelectOption>
					<NativeSelectOption value="value">Sort: Total Value</NativeSelectOption>
					<NativeSelectOption value="projects">Sort: Active Projects</NativeSelectOption>
				</NativeSelect>
				<Button>
					<Plus aria-hidden="true" />
					New Client
				</Button>
			</div>
		</div>
	);
}
