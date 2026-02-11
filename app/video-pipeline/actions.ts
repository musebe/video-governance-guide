"use server";

import { z } from "zod";
import cloudinary from "@/lib/cloudinary";
import { after } from 'next/server';
import { revalidatePath } from "next/cache";

const uploadSchema = z.object({
    publicId: z.string().min(1),
});

/**
 * Fetches the AI-enriched metadata for a specific video.
 * @param {string} publicId - The Cloudinary public identifier.
 */
export async function getVideoMetadata(publicId: string) {
    const validation = uploadSchema.safeParse({ publicId });
    if (!validation.success) {
        throw new Error("Invalid Input");
    }

    // Azure data is often in 'info' or 'context', so we fetch the full resource
    return await cloudinary.api.resource(publicId, {
        resource_type: "video",
        colors: true,
        image_metadata: true,
        // Explicitly request the Azure analysis data
        extended_video_metadata: true
    });
}

/**
 * Signs the exact parameters provided by the Cloudinary Upload Widget.
 * @param {Record<string, any>} paramsToSign - Flat parameter object.
 */
export async function signParameters(paramsToSign: Record<string, string | number | boolean | undefined>) {
    const signature = cloudinary.utils.api_sign_request(
        paramsToSign,
        process.env.CLOUDINARY_API_SECRET!
    );

    after(() => {
        console.log("--- Pipeline Signing Log ---");
        console.log("Parameters hashed:", paramsToSign);
        console.log("Final Signature:", signature);
    });

    return signature;
}

/**
 * Forces the Video Gallery to refresh its data.
 * Call this from the client after a successful upload.
 */
export async function refreshGallery() {
    revalidatePath("/", "page");
}