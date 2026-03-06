import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
    projectId: string;
    title: string;
    company: string;
    description: string;
    tags: string[];
    icon: string;
    index: number;
}

export default function ProjectCard({
    projectId,
    title,
    company,
    description,
    tags,
    icon,
    index,
}: ProjectCardProps) {
    return (
        <div
            data-project-id={projectId}
            className="card-glow rounded-xl fade-in-up"
            style={{ animationDelay: `${index * 0.15}s` }}
        >
            <Card className="h-full border-white/5 bg-card/50 backdrop-blur-sm transition-colors hover:bg-card/80">
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <span className="text-3xl">{icon}</span>
                            <div>
                                <CardTitle className="text-lg text-white">{title}</CardTitle>
                                <p className="text-xs text-zinc-500 mt-0.5">{company}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {/* AI insight indicator (dormant for now) */}
                            <div className="pulse-dot" title="AI insights available" />
                            <ExternalLink className="h-4 w-4 text-zinc-600 transition-colors hover:text-cyan-accent" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <CardDescription className="mb-4 text-sm leading-relaxed text-zinc-400">
                        {description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                            <Badge
                                key={tag}
                                variant="secondary"
                                className="skill-glow border border-white/5 bg-white/5 text-xs font-normal text-zinc-400 hover:text-cyan-accent"
                            >
                                {tag}
                            </Badge>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
