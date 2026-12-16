import type { Metadata } from "next";
import { Arimo, Geist, Geist_Mono, Pacifico } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { SiteHeader } from "@/components/site-header";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import SiteFooter from "@/components/footer/siteFooter";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const pacifico = Pacifico({
	variable: "--font-pacifico",
	weight: "400",
	style: "normal",
	subsets: ["latin"],
});

const arimo = Arimo({
	variable: "--font-arimo-variable",
	weight: "variable",
	style: "normal",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Baby J Studios",
	description: "Welcome to Baby J Studios.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} ${arimo.variable} h-full antialiased`}
			suppressHydrationWarning
		>
			<body className="min-h-full flex flex-col">
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
					<TooltipProvider>
						<SiteHeader />
						{children}
						<SiteFooter />
					</TooltipProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
