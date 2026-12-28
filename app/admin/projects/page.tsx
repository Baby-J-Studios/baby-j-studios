import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectsView from "@/components/admin/Projects/ProjectsView";
import { projects } from "@/components/admin/Projects/projects-data";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { initialClients } from "@/components/admin/Clients/clients-data";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";


export default function ProjectsPage() {
	
	return (
		<div className="space-y-5">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold">Projects</h1>
					<p className="text-muted-foreground">
						Track work, requirements, milestones, and deliverables.
					</p>
				</div>
				<Dialog>
					<DialogTrigger render={<Button type="button" />}>
						<Plus aria-hidden="true" />
						New Project
					</DialogTrigger>
					<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
						<form className="space-y-4">
							<DialogHeader>
								<DialogTitle>New Project</DialogTitle>
								<DialogDescription>Enter the details for your new project.</DialogDescription>
							</DialogHeader>
							<div className="space-y-2">
								<Label htmlFor="project-name">Project Name</Label>
								<Input id="project-name" name="projectName" placeholder="Enter project name" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="project-client">Client</Label>
								<NativeSelect id="project-client" name="client" defaultValue="" className="w-full">
									<NativeSelectOption value="" disabled>Select a client</NativeSelectOption>
									{initialClients.map((client) => (
										<NativeSelectOption key={client.id} value={client.id}>
											{client.name}
										</NativeSelectOption>
									))}
								</NativeSelect>
							</div>
							<div>
								<Label htmlFor="project-description">Description</Label>
								<Textarea id="project-description" name="description" placeholder="Enter project description" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="project-requirements">Requirements</Label>
								<Textarea id="project-requirements" name="requirements" placeholder="Enter requirements separated by commas" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="project-milestones">Milestones</Label>
								<Textarea id="project-milestones" name="milestones" placeholder="Enter milestones separated by commas" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="project-deliverables">Deliverables</Label>
								<Textarea id="project-deliverables" name="deliverables" placeholder="Enter deliverables separated by commas" />
							</div>
							<div className="space-y-2">
								<Label htmlFor="project-due-date">Due Date</Label>
								<Input id="project-due-date" name="dueDate" type="date" />
							</div>
							<DialogFooter>
								<Button type="button">Submit</Button>
							</DialogFooter>
						</form>
					</DialogContent>
				</Dialog>
			</div>

			<ProjectsView projects={projects} />
		</div>
	);
}
