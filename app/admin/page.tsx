import Link from "next/link";
import { adminNavigation } from "@/components/admin/admin-navigation";
import { AdminSectionPage } from "@/components/admin/admin-section-page";

export default function AdminDashboardPage() {
	return (
		<AdminSectionPage
			title="Admin overview"
			description="A central workspace for managing studio operations."
		>
			<div className="mb-6 rounded-xl border bg-card p-5">
				<h2 className="font-semibold">Workspace setup</h2>
				<p className="mt-2 text-sm text-muted-foreground">
					This admin area is a starting point. Its sections are not yet connected
					to authentication or a data store.
				</p>
			</div>
			<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
				{adminNavigation.slice(1).map((item) => (
					<Link
						key={item.href}
						href={item.href}
						className="group rounded-xl border bg-card p-5 transition-colors hover:border-primary/60 hover:bg-accent/40"
					>
						<h2 className="font-semibold group-hover:text-foreground">
							{item.label}
						</h2>
						<p className="mt-2 text-sm text-muted-foreground">
							Open {item.label.toLowerCase()} workspace
						</p>
					</Link>
				))}
			</div>
		</AdminSectionPage>
	);
}
