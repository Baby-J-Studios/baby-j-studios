"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavigation } from "@/components/admin/admin-navigation";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

function formatSegment(segment: string) {
	return decodeURIComponent(segment)
		.replace(/[-_]/g, " ")
		.replace(/\b\w/g, (character) => character.toUpperCase());
}

export function AdminBreadcrumb() {
	const pathname = usePathname();
	const segments = pathname.split("/").filter(Boolean);
	const sectionSegment = segments[1];
	const section = adminNavigation.find(
		(item) => item.href === `/admin/${sectionSegment}`,
	);

	if (segments.length === 1) {
		return (
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbPage>Admin</BreadcrumbPage>
				</BreadcrumbList>
			</Breadcrumb>
		);
	}

	const detailSegment = segments[2];
	const detailLabel = detailSegment
		? sectionSegment === "leads"
			? "Lead details"
			: sectionSegment === "clients"
				? "Client details"
				: formatSegment(detailSegment)
		: null;

	return (
		<Breadcrumb>
			<BreadcrumbList>
				<BreadcrumbItem>
					<Link href="/admin" className="transition-colors hover:text-foreground">
						Admin
					</Link>
				</BreadcrumbItem>
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					{detailLabel ? (
						<Link
							href={`/admin/${sectionSegment}`}
							className="transition-colors hover:text-foreground"
						>
							{section?.label ?? formatSegment(sectionSegment)}
						</Link>
					) : (
						<BreadcrumbPage>
							{section?.label ?? formatSegment(sectionSegment)}
						</BreadcrumbPage>
					)}
				</BreadcrumbItem>
				{detailLabel ? (
					<>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>{detailLabel}</BreadcrumbPage>
						</BreadcrumbItem>
					</>
				) : null}
			</BreadcrumbList>
		</Breadcrumb>
	);
}
