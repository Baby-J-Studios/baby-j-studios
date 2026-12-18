"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function AdminDashboardPage() {
	const [selectedTimeframe, setSelectedTimeframe] = useState("This Month");
	
	return (
		<div className="my-3 py-2  sm:my-3">
			<div className='flex justify-between'>
				<div className='flex flex-col'>
					<h1 className="text-3xl font-bold ">Dashboard</h1>
					<p className="text-muted-foreground">Overview of your business at a glance</p>
				</div>
				<div>
					<DropdownMenu>
						<DropdownMenuTrigger>
							<Button className="flex items-center gap-2 bg-card">
								<ChevronDown />
								<span>{selectedTimeframe}</span>
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent>
							<DropdownMenuGroup>
								<DropdownMenuItem onClick={() => setSelectedTimeframe("This Month")}>This Month</DropdownMenuItem>
								<DropdownMenuItem onClick={() => setSelectedTimeframe("Last Month")}>Last Month</DropdownMenuItem>
								<DropdownMenuItem onClick={() => setSelectedTimeframe("Last 90 Days")}>Last 90 Days</DropdownMenuItem>
								<DropdownMenuItem onClick={() => setSelectedTimeframe("Year to Date")}>Year to Date</DropdownMenuItem>
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>
		</div>
	);
}
