import Link from "next/link";
import { adminNavigation } from "@/components/admin/admin-navigation";
import { AdminBreadcrumb } from "@/components/admin/AdminBreadcrumb";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import Image from "next/image";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";


export default function AdminLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="min-h-screen bg-muted/40 md:flex">
			<aside className="border-b bg-card-foreground md:min-h-screen  md:w-64 md:shrink-0 md:border-b-0 md:border-r">
				<div className="flex flex-row items-center content-center text-center border-b px-5 py-4">
					<Link href="/admin" className="flex flex-col items-center gap-1 font-semibold tracking-tight">
						<Image 
							src = '/images/Baby_J.png'
							alt = 'baby J image'
							width={75}
							height={75}
						
						/> 
						
						<div className="text-lg font-medium font-accent text-secondary  ">
							Admin
						</div>
					</Link>
				</div>
				<nav
					aria-label="Admin navigation"
					className="grid grid-cols-2 gap-1 p-3 sm:grid-cols-3 md:flex md:flex-col"
				>
					{adminNavigation.map((item) => item.href === "/admin/contacts" ? (
						<Tooltip key={item.href}>
							<TooltipTrigger type="button" aria-disabled="true" className=" flex gap-1 items-center cursor-not-allowed rounded-md px-3 py-2 text-left text-sm text-secondary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
								{item.label}
								<Badge variant="outline" className="h-4 mt-0.5 border-secondary/60 px-1 text-[0.625rem] text-secondary/60">
									Coming Soon
								</Badge>
							</TooltipTrigger>
							<TooltipContent side="right">Coming Soon</TooltipContent>
						</Tooltip>
					) : (
						<Link
							key={item.href}
							href={item.href}
							className="rounded-md px-3 py-2 text-sm text-secondary transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							{item.label}
						</Link>
					))}
					<div className="mt-4 p-3 border-t border-border/70">
						<Link
							href="/"
							className="text-sm text-popover underline-offset-4 hover:text-marigold"
						>
							View site
						</Link>
					</div>
				</nav>
			</aside>
			<div className="min-w-0 flex-1 p-4 sm:p-8">
				<div className="flex flex-col items-start gap-3 whitespace-nowrap border-b-2 w-full">
					<div>
						<Suspense fallback={<span className="text-sm text-muted-foreground">Admin</span>}>
							<AdminBreadcrumb />
						</Suspense>
					</div>

						<span className="text-3xl font-medium font-accent text-marigold">
							Baby J Studios
						</span>
				</div>		
				<main className="mt-4">
					{children}
				</main>
			</div>
		</div>
	);
}
