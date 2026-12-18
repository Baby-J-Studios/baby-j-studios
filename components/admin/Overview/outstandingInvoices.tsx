import { Card } from "@/components/ui/card";
import { FileClock } from "lucide-react";

export default function OutstandingInvoices() {
	return (
		<Card className="bg-card p-4 rounded-lg flex flex-row items-center">
			<FileClock className="text-muted-foreground size-13 stroke-emerald-500" />
			<div className='flex flex-col ml-4'>
				<h2 className="text-lg text-muted-foreground">Outstanding Invoices</h2>
				<p className="font-bold text-3xl">$2,400</p>
			</div>
		</Card>
	)
}
