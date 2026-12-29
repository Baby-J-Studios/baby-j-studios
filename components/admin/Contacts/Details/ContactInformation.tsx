import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link as LinkIcon, Mail, MapPin, Pencil, Phone } from "lucide-react";

export default function ContactInformation() {
	return (
		<Card>
			<CardHeader>
				<CardTitle><h2>Contact Information</h2></CardTitle>
				<CardAction>
					<Button type="button" variant="ghost" size="icon-sm" aria-label="Edit contact information" aria-disabled="true">
						<Pencil aria-hidden="true" />
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent className="space-y-4">
				<ul className="space-y-3">
					<li className="flex items-center gap-3"><Mail className="size-4 shrink-0" aria-hidden="true" /><span className="break-all">sarahwong.dev@gmail.com</span></li>
					<li className="flex items-center gap-3"><Phone className="size-4 shrink-0" aria-hidden="true" /><span>(415) 555-0199</span></li>
					<li className="flex items-center gap-3"><MapPin className="size-4 shrink-0" aria-hidden="true" /><span>Remote (US)</span></li>
					<li className="flex items-center gap-3"><LinkIcon className="size-4 shrink-0" aria-hidden="true" /><span className="break-all text-blue-700">https://sarahwong.dev</span></li>
				</ul>
				<div className="flex flex-wrap gap-2">
					<Badge variant="secondary">Next.js</Badge>
					<Badge variant="secondary">TypeScript</Badge>
					<Badge variant="secondary">UI/UX</Badge>
					<Badge variant="secondary">Backend</Badge>
					<Badge variant="secondary">Project-Based</Badge>
				</div>
			</CardContent>
		</Card>
	);
}
