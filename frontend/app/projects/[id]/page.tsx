import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectPageProps {
    params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { id } = await params;

    return (
        <div className="min-h-screen px-6 pt-32 pb-24">
            <div className="mx-auto max-w-4xl">
                <Button
                    variant="ghost"
                    className="mb-8 text-zinc-400 hover:text-white"
                    asChild
                >
                    <a href="/#projects">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Projects
                    </a>
                </Button>

                <div className="rounded-xl border border-white/5 bg-card/50 p-8 backdrop-blur-sm">
                    <h1 className="mb-4 text-3xl font-bold text-white capitalize">
                        {id.replace(/-/g, " ")}
                    </h1>
                    <p className="text-zinc-400">
                        Detailed project page coming soon. This page will be powered by the
                        AI backend with deep technical insights from the RAG pipeline.
                    </p>

                    <div className="mt-8 rounded-lg border border-dashed border-white/10 p-6 text-center">
                        <p className="text-sm text-zinc-500">
                            🔮 Phase 3+: This page will show AI-generated architect insights,
                            technical deep-dives, and project documentation pulled from a
                            vector database.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
