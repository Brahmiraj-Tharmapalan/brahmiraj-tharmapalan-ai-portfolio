import { Badge } from "@/components/ui/badge";

interface SkillCategory {
    label: string;
    skills: string[];
    color: string;
}

const skillCategories: SkillCategory[] = [
    {
        label: "Languages",
        color: "from-cyan-500 to-cyan-400",
        skills: ["JavaScript", "TypeScript", "Python"],
    },
    {
        label: "Frontend",
        color: "from-blue-500 to-blue-400",
        skills: ["React", "Next.js", "Redux", "Tailwind CSS", "Material UI", "Shadcn UI"],
    },
    {
        label: "Backend",
        color: "from-purple-500 to-purple-400",
        skills: ["Node.js", "Express.js", "NestJS", "Django", "FastAPI"],
    },
    {
        label: "APIs & Messaging",
        color: "from-pink-500 to-pink-400",
        skills: ["REST", "gRPC", "RabbitMQ"],
    },
    {
        label: "Cloud & DevOps",
        color: "from-orange-500 to-orange-400",
        skills: ["AWS", "Docker", "CI/CD", "Vercel", "Fastly"],
    },
    {
        label: "Databases",
        color: "from-green-500 to-green-400",
        skills: ["PostgreSQL", "MongoDB", "MSSQL", "Redis"],
    },
    {
        label: "Tools & Practices",
        color: "from-yellow-500 to-yellow-400",
        skills: ["Git", "Jira", "Monorepo", "Clean Architecture", "Agile"],
    },
];

export default function SkillBadge() {
    return (
        <div className="space-y-6">
            {skillCategories.map((category, catIndex) => (
                <div
                    key={category.label}
                    className="fade-in-up"
                    style={{ animationDelay: `${catIndex * 0.1}s` }}
                >
                    <div className="mb-3 flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${category.color}`} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            {category.label}
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                            <Badge
                                key={skill}
                                variant="outline"
                                className="skill-glow border-white/10 bg-white/[0.03] px-3 py-1 text-sm font-normal text-zinc-300 hover:text-white"
                            >
                                {skill}
                            </Badge>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
