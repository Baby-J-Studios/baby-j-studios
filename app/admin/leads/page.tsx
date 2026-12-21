import Link from "next/link";
import {
	AdminEmptyState,
	AdminSectionPage,
} from "@/components/admin/admin-section-page";
import LeadsCards from "@/components/admin/Leads/LeadsCards";

export default function LeadsPage() {
	return (
		<div className="my-3 py-2  sm:my-3">
			<div className='flex flex-col gap-2'>
				<h1 className="text-3xl font-bold">Leads</h1>
				<p className="text-muted-foreground">Track potential clients,outreach, and your sales pipeline.</p>
			</div>
			<div className="mt-4 grid w-full max-w-3xl grid-cols-5 gap-2">
				<LeadsCards status="New" count={6} dotColor="green" />
				<LeadsCards status="Contacted" count={3} dotColor="blue" />
				<LeadsCards status="In Discussion" count={2} dotColor="orange" />
				<LeadsCards status="Proposal Sent" count={1} dotColor="purple" />
				<LeadsCards status="Projects" count={0} dotColor="gray" />
			</div>
		</div>
	);
}
