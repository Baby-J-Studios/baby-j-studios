import { Badge } from "@/components/ui/badge";

export default function ContactAvailabilityBadge({ availability }: { availability: string }) {
	return (
		<Badge className={availability === "Active" ? "bg-blue-100 text-blue-700" : availability === "Limited" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700"}>
			{availability}
		</Badge>
	);
}
