import Image from "next/image";
import welcome from "@/public/images/welcome.png";
import welcomeDark from "@/public/images/Welcome_Dark.png";
import logo from "@/public/images/Baby_J.png";

export default function HomePage() {
	return (
		<main className="flex w-full flex-1 items-center self-center py-24 flex-col">
			
				<Image
					src={welcome}
					alt="Welcome to Baby J Studios"
					sizes="(min-width: 1152px) 1152px, 100vw"
					className="h-auto w-full dark:hidden"
				/>
				<Image
					src={welcomeDark}
					alt="Welcome to Baby J Studios"
					sizes="(min-width: 1152px) 1152px, 100vw"
					className="hidden h-auto w-full dark:block"
				/>
			
			
			<div className="mt-8 text-center flex flex-col gap-2">
				<span className="text-3xl font-semibold">Where your software is crafted, not generated</span>
				<span className="text-lg text-logo-blue">No Black Box, No Shortcuts, No BS</span>
				<span className="text-sm text-muted-foreground">We believe in transparency and quality in every line of code.</span>
			</div>
			<div>
				<button className="mt-4 py-2 bg-logo-blue text-background rounded-lg hover:bg-logo-blue/80 transition px-7 py-2">
					Contact Us
				</button>
			</div>
		
			
		</main>
	);
}