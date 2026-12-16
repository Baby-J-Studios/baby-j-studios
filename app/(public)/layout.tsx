import SiteFooter from "@/components/footer/siteFooter";
import { SiteHeader } from "@/components/site-header";

export default function PublicLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<>
			<SiteHeader />
			{children}
			<SiteFooter />
		</>
	);
}
