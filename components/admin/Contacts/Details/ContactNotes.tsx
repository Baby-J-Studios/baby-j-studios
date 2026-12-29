import ContactNoteCard from "./ContactNoteCard";

const exampleNotes = [
	{
		title: "Client feedback",
		date: "2026-12-01",
		displayDate: "Dec 1, 2026",
		details: "The client would like a simpler homepage layout and clearer calls to action.",
	},
	{
		title: "Project timeline",
		date: "2026-11-28",
		displayDate: "Nov 28, 2026",
		details: "The project team plans to review the design before development begins.",
	},
];

export default function ContactNotes() {
	return (
		<div className="space-y-3">
			<p className="text-sm text-muted-foreground">Example notes</p>
			<div className="grid gap-4 md:grid-cols-2">
				{exampleNotes.map((note) => (
					<ContactNoteCard key={note.title} note={note} />
				))}
			</div>
		</div>
	);
}
