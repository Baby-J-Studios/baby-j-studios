import { Badge } from "@/components/ui/badge";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import ContactAvailabilityBadge from "./ContactAvailabilityBadge";

export default function ContactDetailHeader({ name, role, title, availability }: { name: string; role: string; title: string; availability: string }) {
	return (
		<div className="space-y-4">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem><span className="font-medium text-blue-700">Contacts</span></BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem><BreadcrumbPage>Contact Details</BreadcrumbPage></BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div className="flex min-w-0 items-center gap-4">
					<div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-xl font-bold text-blue-700">
						{name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("")}
					</div>
					<div className="min-w-0">
						<div className="flex flex-wrap items-center gap-2">
							<h1 className="text-2xl font-bold">{name}</h1>
							<Badge className="bg-blue-100 text-blue-700">{role}</Badge>
							<ContactAvailabilityBadge availability={availability} />
						</div>
						<p className="text-sm text-muted-foreground">{title} · Remote · Last worked: Oct 2026</p>
					</div>
				</div>
				<Button type="button" variant="outline" aria-disabled="true">
					Actions <ChevronDown aria-hidden="true" />
				</Button>
			</div>
		</div>
	);
}
