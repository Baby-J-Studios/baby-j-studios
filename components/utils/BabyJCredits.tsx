"use client";

import { useRef } from "react";
import Image from "next/image";
import {
	motion,
	useScroll,
	useTransform,
	useReducedMotion,
} from "motion/react";

export default function BabyJCredits() {
	const ref = useRef<HTMLElement>(null);
	const reduceMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end end"],
	});

	const y = useTransform(
		scrollYProgress,
		[0, 1],
		["calc(0% + 35vh + 0svh)", "calc(-100% + 0vh + 100svh)"]
	);

	return (
		<section
			ref={ref}
			className={`relative ${
				reduceMotion ? "" : "h-[300svh]"
			}`}
		>
			<div
				className={
					reduceMotion
						? "py-20"
						: "sticky top-0 h-svh overflow-hidden"
				}
			>
				<motion.div
					style={reduceMotion ? undefined : { y }}
					className="mx-auto flex max-w-2xl flex-col items-center gap-12 px-6 text-center"
				>
					<h2 className="text-5xl font-bold sm:text-7xl">
						Why Baby J?
					</h2>

					<div className="space-y-4 text-xl">
						<p>Every business has a story.</p>
						<p>Ours starts with a cat.</p>
					</div>

					<p className="text-xl text-blush-pink">
						The inspiration behind the name
					</p>

					<Image
						src="/images/Jimin.jpg"
						alt="Jimin, the Baby J Studios mascot"
						width={300}
						height={300}
						className="object-contain"
					/>

					<div>
						<h3 className="text-6xl font-bold">
							Jimin
						</h3>

						<p className="mt-4 text-xl text-logo-blue">
							Affectionately known as Baby J.
						</p>
					</div>

					<div className="space-y-6 text-xl">
						<p>Chief Supervising Officer</p>
						<p>Professional desk inspector</p>
						<p>Unpaid emotional support</p>
					</div>

					<div className="space-y-3 text-xl pb-40 font-semibold text-marigold ">
						<p>Technical contributions: zero.</p>
						<p>Moral support: immeasurable.</p>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
