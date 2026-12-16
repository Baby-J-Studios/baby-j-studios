
import Image from "next/image";
import welcome from "@/public/images/welcome.png";
import welcomeDark from "@/public/images/Welcome_Dark.png";
import Link from "next/link";

export default function HomePage() {
	return (
		<main className="flex min-h-dvh flex-col w-full flex-1 items-center justify-center px-4 py-8 md:py-24">
			<div className="flex w-full flex-col items-center justify-center gap-10 md:gap-7">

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

				<div className="flex flex-col gap-5 text-center md:mt-8 md:gap-6">

					<h1 className="text-4xl font-semibold leading-tight md:text-3xl">
						Where your software is crafted, not generated
					</h1>

					<span className="text-xl text-logo-blue md:text-lg">
						No Black Box, No Shortcuts, No BS
					</span>

					<span className="text-base leading-relaxed text-muted-foreground md:text-sm">
						We believe in transparency and quality in every line of code.
					</span>

				</div>

				<div className="flex w-full justify-center  md:mt-4">
					<Link
						href="/contact"
						className="w-full max-w-xs rounded-lg bg-logo-blue px-7 py-3 text-center text-background transition hover:bg-logo-blue/80 md:w-fit md:py-2"
					>
						Contact Us
					</Link>
				</div>

			</div>
			
		</main>
	);
}
