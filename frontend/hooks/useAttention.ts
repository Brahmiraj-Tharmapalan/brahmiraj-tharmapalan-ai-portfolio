"use client";

import { useCallback, useRef, useState } from "react";

interface FocusEvent {
    projectId: string;
    timestamp: number;
}

interface InsightData {
    projectId: string;
    insight: string;
    techDetail: string;
    source: string;
    timestamp: string;
}

interface UseAttentionReturn {
    activeProjectId: string | null;
    insightData: InsightData | null;
    isLoading: boolean;
    isVisible: boolean;
    handleProjectHover: (projectId: string) => void;
    handleProjectLeave: (projectId: string) => void;
    dismiss: () => void;
}

const STARE_THRESHOLD_MS = 1500;

export function useAttention(): UseAttentionReturn {
    const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
    const [insightData, setInsightData] = useState<InsightData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const fetchedRef = useRef<Set<string>>(new Set());
    const cacheRef = useRef<Map<string, InsightData>>(new Map());

    const fetchInsight = useCallback(async (projectId: string) => {
        // Check cache first
        const cached = cacheRef.current.get(projectId);
        if (cached) {
            setInsightData(cached);
            setIsLoading(false);
            setIsVisible(true);
            return;
        }

        setIsLoading(true);
        setIsVisible(true);

        try {
            const response = await fetch("/api/brain", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ projectId }),
            });

            if (!response.ok) throw new Error("Failed to fetch insight");

            const data: InsightData = await response.json();
            cacheRef.current.set(projectId, data);
            setInsightData(data);
        } catch (error) {
            console.error("Error fetching insight:", error);
            setInsightData(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleProjectHover = useCallback(
        (projectId: string) => {
            // Clear any existing timer
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }

            setActiveProjectId(projectId);

            // Start the stare timer
            timerRef.current = setTimeout(() => {
                // Fire the focus event
                const event: FocusEvent = {
                    projectId,
                    timestamp: Date.now(),
                };
                console.log("🧠 Focus detected:", event);

                // Fetch insight if not already fetched in this session
                if (!fetchedRef.current.has(projectId)) {
                    fetchedRef.current.add(projectId);
                    fetchInsight(projectId);
                } else {
                    // Show cached version
                    const cached = cacheRef.current.get(projectId);
                    if (cached) {
                        setInsightData(cached);
                        setIsVisible(true);
                    }
                }
            }, STARE_THRESHOLD_MS);
        },
        [fetchInsight]
    );

    const handleProjectLeave = useCallback((_projectId: string) => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        setActiveProjectId(null);
        // Don't hide immediately - let the user read the insight
    }, []);

    const dismiss = useCallback(() => {
        setIsVisible(false);
        setInsightData(null);
    }, []);

    return {
        activeProjectId,
        insightData,
        isLoading,
        isVisible,
        handleProjectHover,
        handleProjectLeave,
        dismiss,
    };
}
