import Image from "next/image";
import Link from "next/link";


export default function HomePage() {
	return (
		<main className="flex min-h-dvh w-full flex-1 flex-col items-center justify-center px-4 py-8 md:py-24">
			<div className="flex w-full flex-col items-center justify-center gap-10 md:gap-7">
				<Image
					src="/images/welcome.png"
					alt="Welcome to Baby J Studios"
					width={1152}
					height={648}
					sizes="(min-width: 1152px) 1152px, 100vw"
					className="h-auto w-full dark:hidden"
				/>
				<Image
					src="/images/Welcome_Dark.png"
					alt="Welcome to Baby J Studios"
					width={1152}
					height={648}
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
				<Link
					href="/contact"
					className="w-full max-w-xs rounded-lg bg-logo-blue px-7 py-3 text-center text-background transition hover:bg-logo-blue/80 md:mt-4 md:w-fit md:py-2"
				>
					Contact Us
				</Link>
			</div>
		</main>
	);
}