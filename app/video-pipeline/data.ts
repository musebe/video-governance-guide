import cloudinary from "@/lib/cloudinary";
import { unstable_noStore as noStore } from "next/cache"; // Import this

export async function getGovernedVideos() {
    // 1. Force dynamic fetching (Disable Cache)
    // This ensures we always see the current "Approved" status, not the stale "Pending" one.
    noStore();

    try {
        const results = await cloudinary.api.resources({
            type: "upload",
            prefix: "governance/uploads",
            resource_type: "video",
            max_results: 50,
            direction: "desc",
            moderation: true,
            context: true,
            tags: true,
            metadata: true
        });

        return results.resources;
    } catch (error) {
        console.error("Failed to fetch governance videos:", error);
        return [];
    }
}