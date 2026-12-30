import Link from "next/link";
import { Suspense } from "react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import InvoiceDetailHeader from "@/components/admin/Invoices/Details/InvoiceDetailHeader";
import InvoiceDetailsCard from "@/components/admin/Invoices/Details/InvoiceDetailsCard";
import PaymentScheduleCard from "@/components/admin/Invoices/Details/PaymentScheduleCard";
import { invoiceDetails } from "@/components/admin/Invoices/Details/invoice-details-data";
import { invoices } from "@/components/admin/Invoices/invoices-data";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function InvoiceDetailsPage({ params }: { params: Promise<{ id: string }> }) {
	return (
		<Suspense fallback={<p className="text-muted-foreground">Loading invoice...</p>}>
			<InvoiceDetailsContent params={params} />
		</Suspense>
	);
}

async function InvoiceDetailsContent({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	const invoice = invoices.find((item) => item.number === id);
	const details = invoiceDetails[id];

	if (!invoice || !details) {
		return (
			<AdminSectionPage title="Invoice not found" description="That invoice could not be found.">
				<Link href="/admin/invoices" className="text-sm font-medium underline underline-offset-4">Back to invoices</Link>
			</AdminSectionPage>
		);
	}

	return (
		<div className="space-y-5">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem><BreadcrumbLink render={<Link href="/admin/invoices" />}>Invoices</BreadcrumbLink></BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem><BreadcrumbPage>{invoice.number}</BreadcrumbPage></BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<InvoiceDetailHeader key={invoice.number} invoice={invoice} project={details.project} />
			<div className="grid gap-4 lg:grid-cols-3">
				<InvoiceDetailsCard key={invoice.number} invoice={invoice} details={details} />
				<PaymentScheduleCard payments={details.payments} />
			</div>
		</div>
	);
}
