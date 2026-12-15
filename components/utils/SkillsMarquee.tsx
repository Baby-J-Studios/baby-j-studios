import "./SkillsMarquee.css";

export default function SkillsMarquee({
	skills,
}: {
	skills: string[];
}) {
	return (
		<div
			className="
				w-full overflow-hidden
				mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]
				motion-reduce:overflow-x-auto
				motion-reduce:mask-none
			"
		>
			<div className="skills-marquee-track flex w-[80vw]">
				{[0, 1].map((group) => (
					<div
						key={group}
						aria-hidden={group === 1}
						className="flex shrink-0 gap-4 pr-4"
					>
						{skills.map((skill) => (
							<span
								key={skill}
								className="
									whitespace-nowrap
									rounded-full
									border border-logo-blue
									px-6 py-3
									text-logo-blue
								"
							>
								{skill}
							</span>
						))}
					</div>
				))}
			</div>
		</div>
	);
}
