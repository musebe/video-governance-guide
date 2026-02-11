'use client';

import { CldVideoPlayer } from 'next-cloudinary';
import 'next-cloudinary/dist/cld-video-player.css';
import { useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';

interface VideoPlayerProps {
  publicId: string;
}

export default function VideoPlayer({ publicId }: VideoPlayerProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className='flex flex-col items-center justify-center w-full h-full bg-zinc-900/50 text-zinc-400 gap-3 p-6 text-center border border-zinc-800 rounded-md'>
        <Loader2 className='h-6 w-6 animate-spin text-zinc-500' />
        <div className='space-y-1'>
          <p className='text-xs font-medium text-zinc-300'>Media Processing</p>
          <p className='text-[10px] text-zinc-500'>
            Formats are being generated...
          </p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className='flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-xs rounded transition-colors'
        >
          <RefreshCw className='h-3 w-3' />
          Reload
        </button>
      </div>
    );
  }

  return (
    <CldVideoPlayer
      width='1920'
      height='1080'
      src={publicId}
      controls
      transformation={{
        width: 1920,
        height: 1080,
        crop: 'fill',
        gravity: 'auto',
      }}
      // Fixed: Explicitly typed 'e' as any to satisfy the linter
      onError={(e: unknown) => {
        console.error('Player Error:', e);
        setError(true);
      }}
    />
  );
}
