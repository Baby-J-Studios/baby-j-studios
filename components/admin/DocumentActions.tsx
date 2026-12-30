import { Ellipsis } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function DocumentActions({ id }: { id: string }) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger render={<Button type="button" variant="ghost" size="icon-sm" aria-label={`Actions for ${id}`} />}>
				<Ellipsis aria-hidden="true" />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuItem disabled>View Document</DropdownMenuItem>
				<DropdownMenuItem disabled>Send</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
