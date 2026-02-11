'use client';

import {
  CldUploadWidget,
  type CloudinaryUploadWidgetResults,
} from 'next-cloudinary';
import { Button } from '@/components/ui/button';

/**
 * Agentic Video Pipeline Uploader.
 * Standard: signatureEndpoint must be a string URL per library types.
 */
export default function VideoUploader({
  onUploadSuccess,
}: {
  onUploadSuccess: (result: CloudinaryUploadWidgetResults) => void;
}) {
  return (
    <CldUploadWidget
      signatureEndpoint='/api/sign-cloudinary' // Fixed: Restored to string URL
      uploadPreset='video-governance-preset'
      options={{
        resourceType: 'video',
        sources: ['local'],
        multiple: false,
      }}
      onSuccess={(result: CloudinaryUploadWidgetResults) =>
        onUploadSuccess(result)
      }
    >
      {({ open }) => (
        <Button onClick={() => open?.()} className='font-bold'>
          Upload for AI Governance
        </Button>
      )}
    </CldUploadWidget>
  );
}
