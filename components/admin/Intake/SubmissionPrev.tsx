import { Card, CardTitle } from "@/components/ui/card";
import { SiGooglesheets } from "@icons-pack/react-simple-icons";

type SubmissionPrevProps = {
    title: string;
    date: string;
};

export default function SubmissionPrev({ title, date }: SubmissionPrevProps ) {
    return (
        <Card className="p-4 bg-muted">
            <div className="flex flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-1">
                    <SiGooglesheets size={20} color='green' />
                    <CardTitle>{title}</CardTitle>
                </div>
                <span>{date}</span>
            </div>
        </Card>
    );
}