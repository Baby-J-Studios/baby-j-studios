import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

type ProjectsToolbarProps = {
	search: string;
	setSearch: (search: string) => void;
	status: "Completed" | "In Progress" | "Pending" | "All";
	setStatus: (status: "Completed" | "In Progress" | "Pending" | "All") => void;
	sort: "name" | "client" | "progress" | "dueDate" | "status";
	setSort: (sort: "name" | "client" | "progress" | "dueDate" | "status") => void;
};

export default function ProjectsToolbar({
	search,
	setSearch,
	status,
	setStatus,
	sort,
	setSort,
}: ProjectsToolbarProps) {
	const sortOptions = [
		{ key: "dueDate", label: "Due Date" },
		{ key: "status", label: "Status" },
		{ key: "client", label: "Client" },
		{ key: "progress", label: "Progress" },
		{ key: "name", label: "Name" },
	];

	const statusOptions = [
		{ key: "All", label: "All" },
		{ key: "Completed", label: "Completed" },
		{ key: "In Progress", label: "In Progress" },
		{ key: "Pending", label: "Pending" },
	];

	return (
		<div className="flex flex-col mb-3 gap-3 lg:flex-row lg:items-center lg:justify-between">
			<div className="relative w-full lg:max-w-sm">
				<Search
					className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<Input
					aria-label="Search projects"
					placeholder="Search projects..."
					className="pl-8"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
				/>
			</div>

			<div className="flex flex-wrap gap-2">
				<Select
					value={status}
					onValueChange={(value) =>
						setStatus(value as ProjectsToolbarProps["status"])
					}
				>
					<SelectTrigger aria-label="Filter by status">
						<SelectValue>
							Status: {statusOptions.find((option) => option.key === status)?.label}
						</SelectValue>
					</SelectTrigger>

					<SelectContent>
						{statusOptions.map(({ key, label }) => (
							<SelectItem key={key} value={key}>
								{label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				<Select
					value={sort}
					onValueChange={(value) =>
						setSort(value as ProjectsToolbarProps["sort"])
					}
				>
					<SelectTrigger aria-label="Sort projects">
						<SelectValue>
							Sort: {sortOptions.find((option) => option.key === sort)?.label}
						</SelectValue>
					</SelectTrigger>

					<SelectContent>
						{sortOptions.map(({ key, label }) => (
							<SelectItem key={key} value={key}>
								{label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
		</div>
	);
}