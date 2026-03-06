import { NextResponse } from "next/server";

// Curated AI Architect insights for each project
const projectInsights: Record<string, { insight: string; techDetail: string }> = {
    "airline-booking-platform": {
        insight:
            "This project demonstrates expertise in distributed systems design. The monorepo micro-frontend architecture with Navitaire integration shows deep understanding of enterprise-scale booking systems and real-time inventory management.",
        techDetail:
            "The combination of SSR for SEO-critical pages and SSG for static content, coupled with Redis caching and RabbitMQ messaging, achieved sub-200ms TTFB — a 40% improvement. gRPC reduced service-to-service latency by 60% compared to REST.",
    },
    "pawning-mobile-app": {
        insight:
            "This backend showcases a clean Service-Repository pattern in Django with PostgreSQL. The multi-role authentication layer handles complex financial workflows critical for regulated pawn shop operations.",
        techDetail:
            "PostgreSQL's Row Level Security enforces branch-level data isolation. The API follows HATEOAS principles with granular permission scoping. Celery tasks handle async workflows like loan maturity calculations and regulatory reporting.",
    },
    "ethereum-wallet-extension": {
        insight:
            "Building a Chrome extension for Ethereum transactions requires deep understanding of Web3 security patterns. The Redux state management ensures deterministic wallet state across complex transaction flows.",
        techDetail:
            "Implements EIP-1559 transaction formatting with dynamic gas estimation from multiple oracle sources. Private keys never leave the extension context — all cryptographic operations happen in-memory via Web Crypto API.",
    },
    "hr-management-system": {
        insight:
            "This HR system implements a sophisticated RBAC model with multi-level approval workflows. The React + ASP.NET stack communicates through typed API contracts for compile-time safety.",
        techDetail:
            "The approval workflow engine supports configurable chains with parallel and sequential nodes. MSSQL stored procedures handle payroll calculations with indexed views for fast reporting across thousands of records with ACID guarantees.",
    },
};

export async function POST(request: Request) {
    try {
        const { projectId } = await request.json();

        const data = projectInsights[projectId];
        if (!data) {
            return NextResponse.json({ error: "Project not found" }, { status: 404 });
        }

        // Small delay to simulate AI thinking
        await new Promise((resolve) => setTimeout(resolve, 800));

        return NextResponse.json({
            projectId,
            insight: data.insight,
            techDetail: data.techDetail,
            source: "ai-architect",
            timestamp: new Date().toISOString(),
        });
    } catch {
        return NextResponse.json(
            { error: "Failed to generate insight" },
            { status: 500 }
        );
    }
}
