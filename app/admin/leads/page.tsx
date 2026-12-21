import LeadsTable from "@/components/admin/Leads/LeadsTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function LeadsPage() {
	return (
		<div className="my-3 py-2  sm:my-3">
			<div className='flex flex-row justify-between items-center'>
				<div className='flex flex-col gap-2'>
					<h1 className="text-3xl font-bold">Leads</h1>
					<p className="text-muted-foreground">Track potential clients,outreach, and your sales pipeline.</p>
				</div>
				<Button>
					<Plus className="mr-2" />
					Add Lead
				</Button>
			</div>
			<LeadsTable />
		</div>
	);
}
