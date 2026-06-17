import { z } from "zod";

// ============================================
// Visual Template Types (Universal 30)
// Copying relevant parts from Nexi-4
// ============================================

export const VisualTemplateSchema = z.enum([
    "typo_hero", "quote_block", "word_cloud", "kinetic_text", "split_reveal", "scrolling_ticker",
    "data_chart", "big_stat", "dial_gauge", "trend_line", "table_grid", "star_rating",
    "timeline", "process_flow", "cycle_loop", "network_grid", "tree_map", "mind_map", "algorithm_step",
    "checklist", "vs_split", "grid_gallery", "icon_list", "two_col_text", "device_mockup",
    "funnel_target", "pyramid_level", "venn_diagram", "gear_mechanism", "roadmap_path", "cta_final"
]);

export type VisualTemplate = z.infer<typeof VisualTemplateSchema>;

// ... (We can copy the full file content if strict validation is needed, 
// for now defining key interfaces needed for API calls)

export interface GenerateVideoPayload {
    prompt: string;
    voiceId?: string;
    voiceConfig?: Record<string, unknown>;
    userImageUrl?: string;
    userImageUrls?: string[];
    userImageDescriptions?: Record<string, unknown>[];
    userId?: string;
    videoId?: string;
    skipEditing?: boolean;
}

export interface GenerateVideoResponse {
    runId: string;
    videoId?: string;
}

export interface VideoStatusResponse {
    status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
    videoUrl?: string;
    error?: string;
    progress?: {
        step: number;
        totalSteps: number;
        message: string;
        percentage: number;
    };
}
