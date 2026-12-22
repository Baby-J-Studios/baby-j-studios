"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import SubmissionPrev from "./SubmissionPrev";

export default function AllSubmissions() {
	const [search, setSearch] = useState("");
	const [oldestFirst, setOldestFirst] = useState(false);

	const submissions = [
		{ title: "Riverside Cafe", date: "2026-12-22" },
		{ title: "Parkside Diner", date: "2026-12-21" },
		{ title: "Lakeside Bistro", date: "2026-12-20" },
		{ title: "Greenwood Florals", date: "2026-12-18" },
		{ title: "Northstar Fitness", date: "2026-12-17" },
		{ title: "Summit Dental Studio", date: "2026-12-15" },
		{ title: "Juniper Boutique", date: "2026-12-14" },
		{ title: "Harbor & Hearth", date: "2026-12-12" },
		{ title: "Bright Path Tutoring", date: "2026-12-10" },
		{ title: "Oakline Real Estate", date: "2026-12-08" },
		{ title: "Copper Moon Studio", date: "2026-12-06" },
		{ title: "Evergreen Wellness", date: "2026-12-04" },
	];

	const matchingSubmissions = submissions
		.filter((submission) => submission.title.toLowerCase().includes(search.trim().toLowerCase()))
		.sort((first, second) => oldestFirst
			? first.date.localeCompare(second.date)
			: second.date.localeCompare(first.date));

	return (
		<div className="flex flex-col gap-4  p-4">
			<div className="flex shrink-0 flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
				<Input
					value={search}
					onChange={(event) => setSearch(event.target.value)}
					placeholder="Search submissions..."
					aria-label="Search submissions by name"
					className="lg:max-w-sm"
				/>
				<NativeSelect
					value={oldestFirst ? "oldest" : "newest"}
					onChange={(event) => setOldestFirst(event.target.value === "oldest")}
					aria-label="Sort submissions by date"
				>
					<NativeSelectOption value="newest">Sort: Newest first</NativeSelectOption>
					<NativeSelectOption value="oldest">Sort: Oldest first</NativeSelectOption>
				</NativeSelect>
			</div>
			<div className="max-h-[80vh] space-y-4 overflow-scroll">
				{matchingSubmissions.map((submission) => (
					<SubmissionPrev
						key={submission.title}
						title={submission.title}
						date={submission.date}
					/>
				))}
			</div>
		</div>
	);
}