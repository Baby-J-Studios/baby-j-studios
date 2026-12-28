import RevenuePrev from "@/components/admin/Overview/RevenuePrev";
import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Plus } from "lucide-react";
import Revenue from "@/components/admin/Overview/Revenue";
import ActiveProjects from "@/components/admin/Overview/ActiveProjects";
import OutstandingInvoices from "@/components/admin/Overview/OutstandingInvoices";
import FollowUpsDue from "@/components/admin/Overview/FollowUpsDue";
import UpcomingFollowUps from "@/components/admin/Overview/UpcomingFollowUps";

export default function AdminDashboardPage() {
	return (
		<div className="my-3 py-2  sm:my-3">
			<div className='flex justify-between items-center'>
				<div className='flex flex-col'>
					<h1 className="text-3xl font-bold ">Dashboard</h1>
					<p className="text-muted-foreground">Overview of your business at a glance</p>
				</div>
				<div className="flex gap-2">
					<Button className="flex items-center gap-2 bg-card">
						<ChevronDown />
						<span>This Month</span>
					</Button>
					<DropdownMenu>
						<DropdownMenuTrigger render={<Button className="flex items-center gap-2 bg-logo-blue text-card" />}>
							<Plus />
							<span>New</span>
							<ChevronDown />
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							<DropdownMenuItem disabled>New Project</DropdownMenuItem>
							<DropdownMenuItem disabled>New Client</DropdownMenuItem>
							<DropdownMenuItem disabled>New Contract</DropdownMenuItem>
							<DropdownMenuItem disabled>New Invoice</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>
			<div className="mt-6 flex flex-wrap gap-2">
				<RevenuePrev />
				<ActiveProjects />
				<OutstandingInvoices />
				<FollowUpsDue />
			</div>
			
			<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 ">
				<Revenue />
				<UpcomingFollowUps />
			</div>
		</div>
	);
}
