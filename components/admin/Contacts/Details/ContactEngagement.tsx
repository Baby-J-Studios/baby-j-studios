import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactEngagement() {
	return (
		<Card>
			<CardHeader>
				<CardTitle><h2>Engagement</h2></CardTitle>
			</CardHeader>
			<CardContent>
				<dl className="divide-y">
					<div className="flex items-center justify-between gap-4 py-2">
						<dt>Availability</dt>
						<dd><Badge className="bg-emerald-100 text-emerald-700">Available</Badge></dd>
					</div>
					<div className="flex justify-between gap-4 py-2"><dt>Rate</dt><dd>$85/hr</dd></div>
					<div className="flex justify-between gap-4 py-2"><dt>Preferred</dt><dd>Project-Based</dd></div>
				</dl>
			</CardContent>
		</Card>
	);
}
