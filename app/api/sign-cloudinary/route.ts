import { NextResponse } from "next/server";
import { signParameters } from "@/app/video-pipeline/actions";

/**
 * API Route to bridge the Cloudinary Widget and Server Actions.
 * Fix: Unwraps 'paramsToSign' to ensure a flat object is hashed.
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Log the structure to confirm the fix
        console.log("Body received:", body);

        // CRITICAL FIX: Extract the inner object.
        // The widget sends { paramsToSign: { ... } }
        const paramsToSign = body.paramsToSign || body.params_to_sign || body;

        // Safety check: ensure we extracted an object, not null/undefined
        if (!paramsToSign || Object.keys(paramsToSign).length === 0) {
            return NextResponse.json({ error: "No parameters found" }, { status: 400 });
        }

        // Sign ONLY the flat parameters
        const signature = await signParameters(paramsToSign);

        return NextResponse.json({ signature });
    } catch (error) {
        console.error("API Route Error:", error);
        return NextResponse.json({ error: "Signature failed" }, { status: 500 });
    }
}