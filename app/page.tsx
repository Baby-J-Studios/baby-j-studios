import Image from "next/image";
import welcome from "@/public/images/welcome.png";
import welcomeDark from "@/public/images/Welcome_Dark.png";

export default function HomePage() {
	return (
		<main className="flex w-full flex-1 items-center self-center px-6 py-24 sm:px-10 flex-col">
			<div className="flex w-full max-w-6xl justify-center items-center flex-h-screen h-screen">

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
			</div>
		</main>
	);
}