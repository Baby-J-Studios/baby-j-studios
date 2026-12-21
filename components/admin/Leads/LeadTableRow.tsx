import Link from "next/link";
import type { ComponentProps } from "react";
import { Ellipsis } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	TableCell,
	TableRow,
} from "@/components/ui/table";
import LeadStatusSelect from "./LeadStatusSelect";
import type { Lead, LeadStatus } from "./leads-data";

type CheckboxChangeValue = Parameters<
	NonNullable<ComponentProps<typeof Checkbox>["onCheckedChange"]>
>[0];

type LeadTableRowProps = {
	lead: Lead;
	isSelected: boolean;
	onSelectionChange: (leadId: number, isSelected: boolean) => void;
	onStatusChange: (leadId: number, status: LeadStatus) => void;
};

export default function LeadTableRow({
	lead,
	isSelected,
	onSelectionChange,
	onStatusChange: updateLeadStatus,
}: LeadTableRowProps) {
	function handleSelectionChange(checkedValue: CheckboxChangeValue) {
		onSelectionChange(lead.id, Boolean(checkedValue));
	}

	function onStatusChange(status: LeadStatus) {
		updateLeadStatus(lead.id, status);
	}

	return (
		<TableRow data-state={isSelected ? "selected" : undefined}>
			<TableCell>
				<Checkbox
					aria-label={`Select ${lead.name}`}
					checked={isSelected}
					onCheckedChange={handleSelectionChange}
				/>
			</TableCell>
			<TableCell className="font-medium">
				<Link
					href={`/admin/leads/${lead.id}`}
					className="underline-offset-4 hover:underline"
				>
					{lead.name}
				</Link>
			</TableCell>
			<TableCell>{lead.businessType}</TableCell>
			<TableCell>${lead.value.toLocaleString()}</TableCell>
			<TableCell>
				{lead.source}
				{lead.sourceDetail ? ` (${lead.sourceDetail})` : ""}
			</TableCell>
			<TableCell>
				<LeadStatusSelect
					status={lead.status}
					onStatusChange={onStatusChange}
				/>
			</TableCell>
			<TableCell>{lead.lastOutreach}</TableCell>
			<TableCell>
				<DropdownMenu>
					<DropdownMenuTrigger>
						<Button
							variant="ghost"
							size="icon-sm"
							aria-label={`Actions for ${lead.name}`}
						>
							<Ellipsis />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuItem>View lead</DropdownMenuItem>
						<DropdownMenuItem>Edit lead</DropdownMenuItem>
						<DropdownMenuItem variant="destructive">
							Archive lead
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</TableCell>
		</TableRow>
	);
}
