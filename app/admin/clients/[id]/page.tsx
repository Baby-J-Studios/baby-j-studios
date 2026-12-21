import ClientDetailsView from "@/components/admin/Clients/ClientDetailsView";

export default async function ClientDetailsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	return <ClientDetailsView clientId={id} />;
}
