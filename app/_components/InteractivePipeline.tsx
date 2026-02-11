'use client';

import { useState } from 'react';
import { Suspense } from 'react';
import VideoUploader from '../video-pipeline/_components/VideoUploader';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { refreshGallery } from '../video-pipeline/actions'; // Import the action

export default function InteractivePipeline() {
  const [status, setStatus] = useState<string | null>(null);

  return (
    <Card className='p-8 border-2 border-dashed bg-zinc-50/50 dark:bg-zinc-950/50'>
      <div className='space-y-4 text-center'>
        <h3 className='text-lg font-semibold'>Try the Pipeline</h3>
        <p className='text-sm text-muted-foreground mb-6'>
          Upload a video to see real-time AI moderation and tagging in action.
        </p>

        <Suspense
          fallback={
            <div className='h-10 w-full animate-pulse bg-zinc-200 rounded-md' />
          }
        >
          <VideoUploader
            onUploadSuccess={async (res) => {
              console.log('Pipeline Result:', res);
              setStatus('Upload Successful - AI Processing...');

              // Trigger the server refresh!
              await refreshGallery();
            }}
          />
        </Suspense>

        {status && (
          <div className='mt-4'>
            <Badge
              variant='outline'
              className='animate-in fade-in bg-green-50 text-green-700 border-green-200'
            >
              {status}
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
}
