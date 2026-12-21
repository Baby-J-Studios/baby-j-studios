import { FileText } from "lucide-react";
import type { Lead } from "../leads-data";

export default function LeadFilesPanel({ lead }: { lead: Lead }) {
	return (
		<section className="rounded-xl border bg-card p-4">
			<h2 className="font-semibold">Files</h2>
			{lead.files.length > 0 ? (
				<ul className="mt-4 space-y-2">
					{lead.files.map((file) => (
						<li
							key={file}
							className="flex items-center gap-2 rounded-lg bg-muted/50 p-3 text-sm"
						>
							<FileText
								className="size-4 text-muted-foreground"
								aria-hidden="true"
							/>
							{file}
						</li>
					))}
				</ul>
			) : (
				<p className="mt-3 text-sm text-muted-foreground">
					No files have been added.
				</p>
			)}
		</section>
	);
}
