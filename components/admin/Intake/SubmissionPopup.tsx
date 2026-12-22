import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SubmissionPopup() {
	return (
		<Tabs defaultValue="Submission" className="gap-0 text-sm">
			<TabsList
				variant="line"
				aria-label="Submission sections"
				className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b p-0"
			>
				<TabsTrigger
					value="Submission"
					className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent py-2 px-4 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground"
				>
					Submission
				</TabsTrigger>
				<TabsTrigger
					value="Project"
					className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent py-2 px-4 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground"
				>
					Project
				</TabsTrigger>
				<TabsTrigger
					value="Additional"
					className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent py-2 px-4 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground"
				>
					Additional
				</TabsTrigger>
			</TabsList>

			<TabsContent value="Submission" className="mt-4">
				<div className="grid grid-cols-2 gap-4 rounded-lg border bg-muted/30 p-4">
					<div>
						<p className="text-xs text-muted-foreground">Full Name</p>
						<p className="mt-1 font-medium">Jane Smith</p>
					</div>

					<div>
						<p className="text-xs text-muted-foreground">Business Name</p>
						<p className="mt-1 font-medium">Smith Photography</p>
					</div>

					<div>
						<p className="text-xs text-muted-foreground">Email</p>
						<p className="mt-1 font-medium">jane@example.com</p>
					</div>

					<div>
						<p className="text-xs text-muted-foreground">Submitted At</p>
						<p className="mt-1 font-medium">Dec 22, 2026 · 10:30 AM</p>
					</div>
				</div>
			</TabsContent>

			<TabsContent value="Project" className="mt-4 space-y-4">
				<div>
					<p className="text-xs text-muted-foreground">Project Type</p>
					<p className="mt-1">Small Business Website</p>
				</div>

				<div>
					<p className="text-xs text-muted-foreground">Estimated Budget</p>
					<p className="mt-1">$1,500 – $2,000</p>
				</div>

				<div>
					<p className="text-xs text-muted-foreground">Desired Features</p>
					<p className="mt-1 rounded-md bg-muted/50 p-3 leading-relaxed">
						I would love a modern photography website with a photo
						gallery, contact form, and online booking. It should
						be mobile-friendly and easy to update.
					</p>
				</div>
			</TabsContent>

			<TabsContent value="Additional" className="mt-4 space-y-4">
				<div>
					<p className="text-xs text-muted-foreground">
						Existing Brand Assets
					</p>
					<div className="mt-2 flex flex-wrap gap-2">
						<span className="rounded-md border py-1.5 px-3">
							company-logo.png
						</span>
						<span className="rounded-md border py-1.5 px-3">
							brand-guidelines.pdf
						</span>
					</div>
				</div>

				<div>
					<p className="text-xs text-muted-foreground">
						Permission to Showcase
					</p>
					<span className="mt-2 inline-flex rounded-full bg-emerald-500/10 py-1 px-2.5 text-xs font-medium text-emerald-600">
						Yes
					</span>
				</div>
			</TabsContent>
		</Tabs>
	);
}