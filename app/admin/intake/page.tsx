"use client"; 
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import IntakeForm from "@/components/admin/Intake/IntakeForm";
import { useState } from "react";
import AllSubmissions from "@/components/admin/Intake/AllSubmissions";
import FormBuilder from "@/components/admin/Intake/FormBuilder";

export default function IntakePage() {
	const [activeTab, setActiveTab] = useState("Intake Form");


	
	return (
		<AdminSectionPage
			title=" Client Intake"
			description="Collect the details needed to understand and qualify new project inquiries."
		>
			
			<Tabs value={activeTab} onValueChange={setActiveTab}>
				<TabsList
					variant="line"
					aria-label="Form Submission"
					className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b p-0"
				>
					<TabsTrigger value="Intake Form" className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground">
						Intake Form
					</TabsTrigger>
					<TabsTrigger value="Submission" className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground">
						Submission
					</TabsTrigger>
					<TabsTrigger value="Form Builder" className="h-auto flex-none shrink-0 rounded-none border-0 border-b-2 border-transparent px-4 py-2 text-sm font-medium text-muted-foreground after:hidden hover:text-foreground data-active:border-primary data-active:text-foreground">
						Form Builder (Coming soon)
					</TabsTrigger>
				</TabsList>
				<TabsContent value="Intake Form">
					<IntakeForm setActiveTab={setActiveTab} />
				</TabsContent>
				<TabsContent value="Submission">
					<AllSubmissions />
				</TabsContent>
				<TabsContent value="Form Builder">
					<FormBuilder />
				</TabsContent>

			</Tabs>
			
			
			
			{/* <AdminEmptyState
				title="Intake is not connected yet"
				description="New intake submissions will appear here after an intake form and data source are configured."
			/> */}
		</AdminSectionPage>
	);
}
