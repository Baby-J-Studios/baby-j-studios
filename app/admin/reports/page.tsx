import { Suspense } from "react";
import { connection } from "next/server";
import ReportsView from "@/components/admin/Reports/ReportsView";

export default function ReportsPage() {
	return (
		<Suspense fallback={<p className="text-muted-foreground">Loading reports...</p>}>
			<ReportsContent />
		</Suspense>
	);
}

async function ReportsContent() {
	await connection();
	return <ReportsView today={new Date().toISOString().slice(0, 10)} />;
}
