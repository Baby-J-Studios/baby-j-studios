
import { Card, CardTitle } from "@/components/ui/card";
import { SiGooglesheets } from "@icons-pack/react-simple-icons";
import { Button } from "@/components/ui/button";

import { DropdownMenu, DropdownMenuGroup, DropdownMenuTrigger, DropdownMenuItem, DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { leads } from "@/components/admin/Leads/leads-data";
import { ChevronDown, Copy, } from "lucide-react";

export default function GoogleFormCard({ url, leadsInDiscovery }: { url: string, leadsInDiscovery: typeof leads }) {
    async function handleCopyLink() {
        try {
            await navigator.clipboard.writeText(url);
        } catch {
            alert("Could not copy the link. Please try again.");
        }
    }
    return (
        <Card className="p-4"> 
            <div className="flex items-center space-x-2">
                <SiGooglesheets size={30} color='green' />
                <CardTitle className="text-2xl font-bold">Google Form <span className=" font-normal">(Current)</span> </CardTitle>
            </div>
            <div className="flex flex-col gap-1">

                <p className="text-muted-foreground">
                    Your Existing Google Form for new client intake
                </p>
                <p className="text-muted-foreground">
                    This should be the first step in Discovery stage for a Lead or Client.
                </p>
            </div>
            <div className='flex flex-row justify-between items-center'>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Button>
                            <span>Send Intake Form</span>
                            <ChevronDown/>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {
                            leadsInDiscovery.map(lead => (
                                <DropdownMenuItem key={lead.id}>{lead.name}</DropdownMenuItem>
                            ))
                        }
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <div className="flex flex-col gap-2">
                <span className="font-medium text-lg">Form Link</span>
				<Button
					type="button"
					onClick={handleCopyLink}
					aria-label="Copy Google Form link"
					className="bg-blush-pink/10 border-2 border-blush-pink p-2 rounded-2xl w-fit"
				>
					docs.google.com/forms/.../viewform
					<Copy aria-hidden="true" className="ml-7" />
				</Button>
            </div>
        </Card>
    )
}