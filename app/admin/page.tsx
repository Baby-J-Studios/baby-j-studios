"use client";
import RevenuePrev from "@/components/admin/Overview/RevenuePrev";
import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, Plus } from "lucide-react";
import { useState } from "react";
import Revenue from "@/components/admin/Overview/Revenue";
import ActiveProjects from "@/components/admin/Overview/ActiveProjects";
import OutstandingInvoices from "@/components/admin/Overview/OutstandingInvoices";
import FollowUpsDue from "@/components/admin/Overview/FollowUpsDue";
import UpcomingFollowUps from "@/components/admin/Overview/UpcomingFollowUps";

export default function AdminDashboardPage() {
	const [selectedTimeframe, setSelectedTimeframe] = useState("This Month");

	function handleSelectThisMonth() {
		setSelectedTimeframe("This Month");
	}

	function handleSelectLastMonth() {
		setSelectedTimeframe("Last Month");
	}

	function handleSelectLast90Days() {
		setSelectedTimeframe("Last 90 Days");
	}

	function handleSelectYearToDate() {
		setSelectedTimeframe("Year to Date");
	}

	return (
		<div className="my-3 py-2  sm:my-3">
			<div className='flex justify-between items-center'>
				<div className='flex flex-col'>
					<h1 className="text-3xl font-bold ">Dashboard</h1>
					<p className="text-muted-foreground">Overview of your business at a glance</p>
				</div>
				<div className="flex gap-2">
					<DropdownMenu>
						<DropdownMenuTrigger>
							<Button className="flex items-center gap-2 bg-card">
								<ChevronDown />
								<span>{selectedTimeframe}</span>
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent>
							<DropdownMenuGroup>
								<DropdownMenuItem onClick={handleSelectThisMonth}>This Month</DropdownMenuItem>
								<DropdownMenuItem onClick={handleSelectLastMonth}>Last Month</DropdownMenuItem>
								<DropdownMenuItem onClick={handleSelectLast90Days}>Last 90 Days</DropdownMenuItem>
								<DropdownMenuItem onClick={handleSelectYearToDate}>Year to Date</DropdownMenuItem>
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
					<DropdownMenu>
						<DropdownMenuTrigger>
							<Button className="flex items-center gap-2 bg-logo-blue text-card">
								<Plus/>
								<span>New</span>
								<ChevronDown />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent>
							<DropdownMenuGroup>
								<DropdownMenuItem>Client</DropdownMenuItem>
								<DropdownMenuItem>Client Intake</DropdownMenuItem>
								<DropdownMenuItem>Project</DropdownMenuItem>
								<DropdownMenuItem>Lead</DropdownMenuItem>
								<DropdownMenuItem>Invoice</DropdownMenuItem>
							</DropdownMenuGroup>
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
