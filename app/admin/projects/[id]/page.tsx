import { Badge } from "@/components/ui/badge";
import { Folder } from "lucide-react";

export default function ProjectPage() {
	return (
		<div>
			<div className='flex justify-between items-center'>
				<div className="flex gap-2 items-center">
					<div className="flex items-center bg-secondary  p-2 rounded-xl">
						<Folder className="size-8 stroke-secondary-foreground" />
					</div>
					<h1 className="text-3xl font-bold">Project Name - Company</h1>
					<Badge className='p-2 text-sm'>Active</Badge>
				</div>
			</div>
		</div>
	);
}