import { format, parseISO } from "date-fns";
import DocumentActions from "@/components/admin/DocumentActions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { contractStatuses, type Contract, type ContractStatus } from "./contracts-data";

const statusStyles: Record<ContractStatus, string> = {
	Draft: "bg-slate-100 text-slate-700",
	Sent: "bg-blue-100 text-blue-700",
	Signed: "bg-emerald-100 text-emerald-700",
	Expired: "bg-amber-100 text-amber-800",
	Cancelled: "bg-red-100 text-red-700",
};

export default function ContractsTable({
	contracts,
	onContractStatusChange,
	onSignedDateChange,
}: {
	contracts: Contract[];
	onContractStatusChange: (id: string, status: ContractStatus) => void;
	onSignedDateChange: (id: string, signed: string) => void;
}) {
	return (
		<div className="overflow-hidden rounded-xl border bg-card shadow-sm">
			<Table aria-label="Contracts">
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead>Contract ID</TableHead>
						<TableHead>Client</TableHead>
						<TableHead>Value</TableHead>
						<TableHead>Status</TableHead>
						<TableHead>Sent Date</TableHead>
						<TableHead>Signed Date</TableHead>
						<TableHead>Actions</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{contracts.length === 0 && (
						<TableRow><TableCell colSpan={7} className="text-center text-muted-foreground"><span role="status">No contracts found.</span></TableCell></TableRow>
					)}
					{contracts.map((contract) => (
						<TableRow key={contract.id}>
							<TableCell className="font-medium">{contract.id}</TableCell>
							<TableCell>{contract.client}</TableCell>
							<TableCell>{contract.value}</TableCell>
							<TableCell>
								<DropdownMenu>
									<DropdownMenuTrigger render={<Button type="button" variant="ghost" className="h-auto p-0" aria-label={`Status for ${contract.id}: ${contract.status}`} />}>
										<Badge className={statusStyles[contract.status]}>{contract.status}</Badge>
									</DropdownMenuTrigger>
									<DropdownMenuContent>
										{contractStatuses.map((status) => (
											<DropdownMenuItem key={status} onClick={() => onContractStatusChange(contract.id, status)}>{status}</DropdownMenuItem>
										))}
									</DropdownMenuContent>
								</DropdownMenu>
							</TableCell>
							<TableCell>{contract.sent}</TableCell>
							<TableCell>
								<Popover>
									<PopoverTrigger render={<Button type="button" variant="ghost" className="h-auto p-0 font-normal" aria-label={`Signed date for ${contract.id}: ${contract.signed ? format(parseISO(contract.signed), "MMM d, yyyy") : "Add date"}`} />}>
										{contract.signed ? format(parseISO(contract.signed), "MMM d, yyyy") : "Add date"}
									</PopoverTrigger>
									<PopoverContent className="w-auto p-0" align="start">
										<Calendar
											mode="single"
											required
											selected={contract.signed ? parseISO(contract.signed) : undefined}
											defaultMonth={contract.signed ? parseISO(contract.signed) : undefined}
											onSelect={(date) => onSignedDateChange(contract.id, format(date, "yyyy-MM-dd"))}
										/>
									</PopoverContent>
								</Popover>
							</TableCell>
							<TableCell><DocumentActions id={contract.id} /></TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
