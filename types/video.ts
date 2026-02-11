/**
 * Shape of the Cloudinary AI Add-on response.
 * Includes Google Video Tagging and AWS Rekognition results.
 */
export interface VideoGovernanceResult {
    tags: string[];
    moderation_labels: Array<{
        name: string;
        confidence: number;
    }>;
    status: 'pending' | 'approved' | 'rejected';
}

/**
 * Core Video Metadata used for the governance dashboard.
 */
export interface VideoAsset {
    public_id: string;
    secure_url: string;
    duration: number;
    governance?: VideoGovernanceResult;
}