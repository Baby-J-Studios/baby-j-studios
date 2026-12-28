import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Trash2, Upload } from "lucide-react";

const files = [
	{ name: "Project brief.pdf", type: "PDF", uploaded: "Nov 28, 2026" },
	{ name: "Brand assets.zip", type: "ZIP", uploaded: "Nov 30, 2026" },
];

export default function Files() {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Files</CardTitle>
				<CardAction><Button type="button" variant="outline"><Upload />Upload File</Button></CardAction>
			</CardHeader>
			<CardContent>
				<ul className="divide-y">
					{files.map((file) => (
						<li key={file.name} className="flex flex-wrap items-center gap-3 py-2">
							<span className="min-w-32 flex-1 font-medium">{file.name}</span>
							<span className="text-muted-foreground">{file.type}</span>
							<span className="text-muted-foreground">Uploaded {file.uploaded}</span>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Download ${file.name}`}><Download /></Button>
							<Button type="button" variant="ghost" size="icon-sm" aria-label={`Delete ${file.name}`}><Trash2 /></Button>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
