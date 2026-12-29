import { Button } from "@/components/ui/button";

export default function ContactDetailTabs() {
	return (
		<div className="flex overflow-x-auto border-b" aria-label="Contact details sections">
			<Button type="button" variant="ghost" aria-disabled="true" className="rounded-none border-b-2 border-blue-700 bg-blue-50 text-blue-700">
				Overview
			</Button>
			<Button type="button" variant="ghost" aria-disabled="true" className="rounded-none">Past Projects (2)</Button>
			<Button type="button" variant="ghost" aria-disabled="true" className="rounded-none">Notes</Button>
			<Button type="button" variant="ghost" aria-disabled="true" className="rounded-none">Files</Button>
		</div>
	);
}
