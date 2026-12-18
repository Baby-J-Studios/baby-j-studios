import { Card } from "@/components/ui/card";
import { Layers } from "lucide-react";

export default function ActiveProjects() {
    return (
        <Card className="bg-card p-4 rounded-lg flex flex-row items-center">
            <Layers className="text-muted-foreground size-13 stroke-blue-500" />
            <div className="">
                <h2 className="text-lg text-muted-foreground">Active Projects</h2>
                <p className="font-bold text-3xl">3</p>
            </div>
        </Card>
    )
}   