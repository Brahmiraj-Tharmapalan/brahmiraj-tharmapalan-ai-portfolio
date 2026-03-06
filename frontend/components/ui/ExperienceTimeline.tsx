import { Briefcase } from "lucide-react";

interface Experience {
    title: string;
    company: string;
    location: string;
    period: string;
    highlights: string[];
}

const experiences: Experience[] = [
    {
        title: "Consultant Next.js Developer",
        company: "BCS Technology International",
        location: "Colombo, Sri Lanka",
        period: "Apr 2025 – Present",
        highlights: [
            "Developed a large-scale airline booking platform using Next.js with a monorepo micro-frontend architecture, integrated with Navitaire services.",
            "Implemented tab-based session management along with SSR and SSG to support independent multi-tab user flows with secure authentication.",
            "Designed and built backend microservices using Node.js, delivering secure REST/gRPC APIs with Redis caching and RabbitMQ messaging.",
            "Integrated CMS-driven content management and implemented AWS Cognito-based authentication for a fully utilized admin panel.",
        ],
    },
    {
        title: "Software Engineer",
        company: "Neuronic Systems",
        location: "Trincomalee, Sri Lanka",
        period: "May 2024 – Apr 2025",
        highlights: [
            "Developed backend services using Python (Django) and PostgreSQL for a pawning mobile application, implementing authentication, authorization, and core business workflows.",
            "Designed RESTful APIs consumed by mobile and web clients, ensuring data integrity and secure access.",
            "Built responsive web interfaces using Next.js and Tailwind CSS with a focus on performance and accessibility.",
        ],
    },
    {
        title: "Associate Software Engineer",
        company: "BotCalm",
        location: "Sri Lanka",
        period: "Sep 2023 – May 2024",
        highlights: [
            "Developed web applications using React, Redux, and Express.js, improving user experience and frontend performance.",
            "Built a secure Ethereum wallet browser extension supporting blockchain transactions and wallet interactions.",
        ],
    },
    {
        title: "Software Engineer Intern",
        company: "Dockyard Total Solutions",
        location: "Colombo, Sri Lanka",
        period: "Mar 2023 – Sep 2023",
        highlights: [
            "Developed a role-based HR Management System using React, ASP.NET, and MSSQL with approval workflows.",
        ],
    },
];

export default function ExperienceTimeline() {
    return (
        <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[19px] top-0 bottom-0 w-[2px] timeline-line opacity-30 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12">
                {experiences.map((exp, index) => (
                    <div
                        key={index}
                        className="fade-in-up relative"
                        style={{ animationDelay: `${index * 0.15}s` }}
                    >
                        <div
                            className={`flex flex-col gap-4 md:flex-row md:gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`}
                        >
                            {/* Timeline dot */}
                            <div className="absolute left-[12px] top-1 z-10 flex h-[16px] w-[16px] items-center justify-center rounded-full border-2 border-cyan-accent bg-background md:left-1/2 md:-translate-x-1/2">
                                <div className="h-2 w-2 rounded-full bg-cyan-accent" />
                            </div>

                            {/* Content card */}
                            <div
                                className={`ml-12 w-full rounded-xl border border-white/5 bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-white/10 hover:bg-card/70 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                                    }`}
                            >
                                <div className="mb-3 flex items-start justify-between gap-2">
                                    <div>
                                        <h3 className="text-base font-semibold text-white">
                                            {exp.title}
                                        </h3>
                                        <div className="mt-1 flex items-center gap-2">
                                            <Briefcase className="h-3 w-3 text-cyan-accent" />
                                            <span className="text-sm text-cyan-accent">
                                                {exp.company}
                                            </span>
                                        </div>
                                        <p className="mt-0.5 text-xs text-zinc-500">
                                            {exp.location}
                                        </p>
                                    </div>
                                    <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400">
                                        {exp.period}
                                    </span>
                                </div>

                                <ul className="space-y-2">
                                    {exp.highlights.map((highlight, hIndex) => (
                                        <li
                                            key={hIndex}
                                            className="flex gap-2 text-sm leading-relaxed text-zinc-400"
                                        >
                                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
