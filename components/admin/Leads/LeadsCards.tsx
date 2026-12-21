import { Card } from "@/components/ui/card";

type LeadCardProps = {
    status: string;
    count: number;
    dotColor: string;
};

export default function LeadsCards({
    status,
    count,
    dotColor,
}: LeadCardProps) {
    return (
        <Card className="flex min-w-0 flex-col gap-2 rounded-xl p-3 shadow-sm sm:p-4">
            <div className="flex items-center gap-2">
                <span
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: dotColor }}
                    aria-hidden="true"
                />

                <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                    {status}
                </p>
            </div>

            <p className="text-2xl font-semibold leading-none tracking-tight tabular-nums sm:text-3xl">
                {count}
            </p>
        </Card>
    );
}