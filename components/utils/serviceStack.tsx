"use client";

import { useRef, useState } from "react";
import {
	motion,
	useScroll,
	useTransform,
	useReducedMotion,
	useMotionValueEvent,
	type MotionValue,
} from "motion/react";

type Service = {
	title: string;
	description: string;
};

const colors = [
	"bg-logo-blue",
	"bg-blush-pink",
	"bg-marigold-light",
	"bg-dusty-periwinkle",
	"bg-frosted-pearl",
];

function ServiceCard({
	service,
	index,
	total,
	progress,
	active,
}: {
	service: Service;
	index: number;
	total: number;
	progress: MotionValue<number>;
	active: boolean;
}) {
	const step = 1 / Math.max(total - 1, 1);
	const start = index * step;
	const end = start + step;
	const isLast = index === total - 1;

	const x = useTransform(
		progress,
		[start - step, start, end],
		[16, 0, -600]
	);

	const y = useTransform(
		progress,
		[start - step, start, end],
		[20, 0, -100]
	);

	const rotate = useTransform(
		progress,
		[start - step, start, end],
		[5, 0, -30]
	);

	const scale = useTransform(
		progress,
		[start - step, start, end],
		[0.94, 1, 1]
	);

	const opacity = useTransform(
		progress,
		[start, start + step * 0.5, end],
		[1, 1, 0]
	);

	return (
		<motion.article
			aria-hidden={!active}
			style={{
				x,
				y,
				rotate,
				scale,
				opacity: isLast ? 1 : opacity,
				zIndex: total - index,
			}}
			className={`
				absolute inset-0
				flex flex-col justify-center
				rounded-2xl p-8 sm:p-12
				text-ink-navy
				shadow-lg
				${colors[index % colors.length]}
			`}
		>
			<span className="mb-6 font-mono text-sm">
				{String(index + 1).padStart(2, "0")} / {total}
			</span>

			<h3 className="text-3xl font-bold sm:text-5xl">
				{service.title}
			</h3>

			<p className="mt-5 text-lg leading-relaxed">
				{service.description}
			</p>
		</motion.article>
	);
}

export default function ServiceStack({
	services,
}: {
	services: Service[];
}) {
	const reduceMotion = useReducedMotion();

	if (reduceMotion) {
		return (
			<section className="space-y-8 px-6 py-16">
				<h2 className="text-5xl font-bold">What we do</h2>

				{services.map((service) => (
					<article key={service.title}>
						<h3 className="text-2xl font-bold">
							{service.title}
						</h3>
						<p className="mt-3">{service.description}</p>
					</article>
				))}
			</section>
		);
	}

	return <AnimatedServiceStack services={services} />;
}

function AnimatedServiceStack({ services }: { services: Service[] }) {
	const ref = useRef<HTMLElement>(null);
	const [activeIndex, setActiveIndex] = useState(0);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end end"],
	});

	useMotionValueEvent(scrollYProgress, "change", (progress) => {
		setActiveIndex(Math.round(progress * Math.max(services.length - 1, 0)));
	});

	const goToCard = (index: number) => {
		ref.current
			?.querySelectorAll<HTMLElement>("[data-service-stop]")
			[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
	};

	return (
		<section
			ref={ref}
			className="services-deck relative"
			style={{
				height: `${Math.max(services.length, 1) * 100}svh`,
			}}
		>
			{services.map((service, index) => (
				<div
					key={service.title}
					aria-hidden="true"
					data-service-stop
					className="service-snap-stop"
					style={{ top: `${index * 100}svh` }}
				/>
			))}
			<div className="sticky top-0 flex h-svh flex-col items-center justify-center gap-6 overflow-hidden px-6">
				<h2 className="text-5xl font-bold sm:text-7xl">
					What we do
				</h2>

				<div className="relative h-80 w-full max-w-lg sm:h-96">
					{services.map((service, index) => (
						<ServiceCard
							key={service.title}
							service={service}
							index={index}
							total={services.length}
							progress={scrollYProgress}
							active={index === activeIndex}
						/>
					))}
				</div>

				<div className="flex items-center gap-4">
					<button
						type="button"
						onClick={() => goToCard(activeIndex - 1)}
						disabled={activeIndex === 0}
						className="rounded-lg border border-border px-4 py-2 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
					>
						Previous
					</button>
					<span aria-live="polite">
						{activeIndex + 1} / {services.length}
					</span>
					<button
						type="button"
						onClick={() => goToCard(activeIndex + 1)}
						disabled={activeIndex >= services.length - 1}
						className="rounded-lg border border-border px-4 py-2 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
					>
						Next
					</button>
				</div>
			</div>
		</section>
	);
}