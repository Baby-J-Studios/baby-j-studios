import Link from "next/link";
import { adminNavigation } from "@/components/admin/admin-navigation";

export default function AdminLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="min-h-screen bg-muted/40 md:flex">
			<aside className="border-b bg-card md:min-h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">
				<div className="flex items-center justify-between border-b px-5 py-4">
					<Link href="/admin" className="font-semibold tracking-tight">
						Baby J Studios
						<span className="ml-2 text-xs font-medium text-muted-foreground">
							ADMIN
						</span>
					</Link>
					<Link
						href="/"
						className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
					>
						View site
					</Link>
				</div>
				<nav
					aria-label="Admin navigation"
					className="grid grid-cols-2 gap-1 p-3 sm:grid-cols-3 md:flex md:flex-col"
				>
					{adminNavigation.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							{item.label}
						</Link>
					))}
				</nav>
			</aside>
			<div className="min-w-0 flex-1 p-4 sm:p-8">{children}</div>
		</div>
	);
}
