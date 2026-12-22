import { ClipboardPen } from "lucide-react";

export default function FormBuilder() {
    return (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border bg-muted p-12 text-center">
            <ClipboardPen className="mb-2 h-12 w-12 text-muted-foreground" />

            <h2 className="text-xl font-semibold">
            Form Builder
            </h2>

            <p className="text-muted-foreground">
                Uhh Pass..
            </p>

            <p className="max-w-sm text-sm text-muted-foreground">
                Come back to me later.
            </p>
        </div>
    );
}