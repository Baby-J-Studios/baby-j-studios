import LeadsTable from "@/components/admin/Leads/LeadsTable";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";

export default function LeadsPage() {
	return (
		<div className="my-3 py-2  sm:my-3">
			<div className='flex flex-row justify-between items-center'>
				<div className='flex flex-col gap-2'>
					<h1 className="text-3xl font-bold">Leads</h1>
					<p className="text-muted-foreground">Track potential clients,outreach, and your sales pipeline.</p>
				</div>
				<Dialog>
					<DialogTrigger className="flex items-center gap-2 ">
						<Button>
							<Plus />
							Add Lead
						</Button>
					</DialogTrigger>
					<DialogContent className="sm:max-w-xl">
						<DialogHeader>
							<DialogTitle>Import leads</DialogTitle>
							<DialogDescription>
								Upload a CSV file or paste CSV content below.
							</DialogDescription>
						</DialogHeader>
						<div className="space-y-4">
							<label
								htmlFor="lead-csv-upload"
								className="block space-y-2 text-sm font-medium"
							>
								Upload a CSV file
								<Input
									id="lead-csv-upload"
									type="file"
									accept=".csv,text/csv"
								/>
							</label>
							<div className="flex items-center gap-3 text-xs text-muted-foreground">
								<div className="h-px flex-1 bg-border" />
								<span>OR</span>
								<div className="h-px flex-1 bg-border" />
							</div>
							<label
								htmlFor="lead-csv-paste"
								className="block space-y-2 text-sm font-medium"
							>
								Paste CSV content
								<Textarea
									id="lead-csv-paste"
									rows={8}
									placeholder="Paste CSV content here..."
								/>
							</label>
						</div>
						<DialogFooter>
							<Button type="button">Import leads</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>
			<LeadsTable />
		</div>
	);
}
