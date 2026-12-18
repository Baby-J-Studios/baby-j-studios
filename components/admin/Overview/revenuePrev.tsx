import { Card } from "@/components/ui/card";
import { ChartNoAxesCombined } from "lucide-react";

export default function RevenuePrev() {
    return (
        <Card className="p-4 flex flex-row items-center ">
            <ChartNoAxesCombined className="stroke-purple-500 size-20" />
            <div className="ml-4 flex flex-col">
                <h2>Revenue</h2>
                <p className=" font-bold text-3xl">$3,000</p>
                <p className="text-green-500"> +10% </p>
            </div>
        </Card>
    )
}