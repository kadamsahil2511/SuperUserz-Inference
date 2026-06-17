/**
 * Shared types for Blueprint and Video (Mirrors video-engine/src/types.ts)
 */

export interface SceneData {
    template: string;
    content: Record<string, unknown>;
    durationInSeconds?: number;
    transition?: "none" | "fade" | "slide" | "wipe";
}

export interface Blueprint {
    scenes: SceneData[];
    brandColors?: {
        primary?: string;
        secondary?: string;
        accent?: string;
        background?: string;
        text?: string;
    };
    logoConfig?: {
        url?: string;
        position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
        scale?: number;
    };
    totalDuration?: number;
    fps?: number;
}

export interface VideoProject {
    _id: string;
    prompt: string;
    status: 'processing' | 'draft_ready' | 'completed' | 'failed';
    blueprint?: Blueprint;
    videoUrl?: string;
    duration?: number;
    createdAt: string;
}
