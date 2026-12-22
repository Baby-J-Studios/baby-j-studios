import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function ProjectsToolbar() {
	return (
		<div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
			<div className="relative w-full lg:max-w-sm">
				<Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
				<Input
					aria-label="Search projects"
					placeholder="Search projects..."
					className="pl-8"
					readOnly
				/>
			</div>
			<div className="flex flex-wrap gap-2">
				<NativeSelect aria-label="Filter by client" defaultValue="all">
					<NativeSelectOption value="all">Client: All</NativeSelectOption>
				</NativeSelect>
				<NativeSelect aria-label="Filter by status" defaultValue="all">
					<NativeSelectOption value="all">Status: All</NativeSelectOption>
				</NativeSelect>
				<NativeSelect aria-label="Sort projects" defaultValue="due-date">
					<NativeSelectOption value="due-date">Sort: Due Date</NativeSelectOption>
				</NativeSelect>
			</div>
		</div>
	);
}
