"use client";

import { useRef, type ReactNode } from "react";
import {
	motion,
	useScroll,
	useTransform,
	useReducedMotion,
} from "motion/react";

interface ScrollSceneProps {
	children: ReactNode;
	className?: string;
}

export default function ScrollScene({
	children,
	className = "",
}: ScrollSceneProps) {
	const ref = useRef<HTMLElement>(null);
	const reduceMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"],
	});

	const opacity = useTransform(
		scrollYProgress,
		[0, 0.25, 0.75, 1],
		[0, 1, 1, 0]
	);

	const y = useTransform(
		scrollYProgress,
		[0, 0.25, 0.75, 1],
		[60, 0, 0, -60]
	);

	const scale = useTransform(
		scrollYProgress,
		[0, 0.25, 0.75, 1],
		[0.95, 1, 1, 0.95]
	);

	return (
		<section
			ref={ref}
			className={`relative ${reduceMotion ? "min-h-svh" : "h-[150svh]"} ${className}`}
		>
			<motion.div
				style={
					reduceMotion
						? undefined
						: { opacity, y, scale }
				}
				className="sticky top-0 flex min-h-svh flex-col items-center justify-center px-6 text-center mask-[linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
			>
				{children}
			</motion.div>
		</section>
	);
}