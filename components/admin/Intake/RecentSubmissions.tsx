"use client";

import { Card, CardTitle } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import SubmissionPopup from "./SubmissionPopup";
import SubmissionPrev from "./SubmissionPrev";

type RecentSubmissionsProps = {
	setActiveTab: (tab: string) => void;
};

const submissions = [
    { title: "Riverside Cafe", date: "2024-06-01" },
    { title: "Parkside Diner", date: "2024-06-02" },
    { title: "Lakeside Bistro", date: "2024-06-03" },
]; 

export default function RecentSubmissions({ setActiveTab }: RecentSubmissionsProps) {
	return (
		<Card className="p-8">
			<CardTitle>Recent Submissions</CardTitle>

			<Dialog>
				<DialogTrigger className="flex flex-col gap-2">
					{submissions.map((submission, index) => (
						<SubmissionPrev
							key={index}
							title={submission.title}
							date={submission.date}
						/>
					))}
				</DialogTrigger>
				<DialogContent className="sm:max-w-2xl">
					<DialogHeader>
						<DialogTitle>Submission Details</DialogTitle>
					</DialogHeader>
					<SubmissionPopup />
				</DialogContent>
			</Dialog>

			<button
				type="button"
				className="cursor-pointer self-end font-bold text-logo-blue"
				onClick={() => setActiveTab("Submission")}
			>
				View all Submissions
			</button>
		</Card>
	);
}