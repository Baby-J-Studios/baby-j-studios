import ProjectOverview from "@/components/admin/Projects/Details/ProjectOverview";
import Requirements from "@/components/admin/Projects/Details/Requirements";
import Milestones from "@/components/admin/Projects/Details/Milestones";
import Deliverables from "@/components/admin/Projects/Details/Deliverables";
import Files from "@/components/admin/Projects/Details/Files";
import { Badge } from "@/components/ui/badge";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenu,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, Folder } from "lucide-react";
import Link from "next/link";

export default function ProjectPage() {
	return (
		<div className="space-y-5">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink render={<Link href="/admin/projects" />}>Projects</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Project Name - Company</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<div className='flex flex-wrap justify-between items-center gap-4'>
				<div className="flex gap-2 items-center">
					<div className="flex items-center bg-secondary  p-2 rounded-xl">
						<Folder className="size-8 stroke-secondary-foreground" />
					</div>
					<div>
						<div className="flex flex-wrap items-center gap-2">
							<h1 className="text-2xl font-bold">Project Name - Company</h1>
							<Badge variant="secondary">In Progress</Badge>
						</div>
						<p className="text-sm text-muted-foreground">Company · Nov 28, 2026 – Dec 18, 2026</p>
					</div>
				</div>
				<DropdownMenu>
					<DropdownMenuTrigger className="flex items-center gap-2">
						<Button>
							Actions
							<ChevronDown />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuItem disabled></DropdownMenuItem>
						<DropdownMenuItem disabled>Delete Project</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>

			<Tabs defaultValue="Overview" className="gap-0">
				<TabsList
					variant="line"
					aria-label="Project details sections"
					className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b p-0"
				>
					<TabsTrigger value="Overview" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Overview</TabsTrigger>
					<TabsTrigger value="Requirements" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Requirements</TabsTrigger>
					<TabsTrigger value="Milestones" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Milestones</TabsTrigger>
					<TabsTrigger value="Deliverables" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Deliverables</TabsTrigger>
					<TabsTrigger value="Files" className="h-auto flex-none rounded-none border-0 border-b-2 border-transparent px-4 py-2 after:hidden data-active:border-primary">Files</TabsTrigger>
				</TabsList>

				<TabsContent value="Overview" className="mt-4">
					<ProjectOverview />
				</TabsContent>

				<TabsContent value="Requirements" className="mt-4">
					<Requirements />
				</TabsContent>

				<TabsContent value="Milestones" className="mt-4">
					<Milestones />
				</TabsContent>

				<TabsContent value="Deliverables" className="mt-4">
					<Deliverables />
				</TabsContent>

				<TabsContent value="Files" className="mt-4">
					<Files />
				</TabsContent>
			</Tabs>
		</div>
	);
}