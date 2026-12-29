import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactNoteCard({
	note,
}: {
	note: {
		title: string;
		date: string;
		displayDate: string;
		details: string;
	};
}) {
	return (
		<Card size="sm">
			<CardHeader>
				<CardTitle>{note.title}</CardTitle>
				<time className="text-sm text-muted-foreground" dateTime={note.date}>{note.displayDate}</time>
			</CardHeader>
			<CardContent>{note.details}</CardContent>
		</Card>
	);
}
