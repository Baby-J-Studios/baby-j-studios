import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LeadBackLink() {
	return (
		<Link
			href="/admin/leads"
			className="mt-5 flex w-fit items-center gap-2 rounded-3xl bg-blush-pink px-2 py-2 text-sm text-card"
		>
			<ArrowLeft aria-hidden="true" />
			Back to leads
		</Link>
	);
}
