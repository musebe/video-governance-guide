import { getGovernedVideos } from '../video-pipeline/data';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import VideoPlayer from './VideoPlayer';
import { Loader2, ShieldAlert } from 'lucide-react';

interface VideoAsset {
  public_id: string;
  created_at: string;
  format: string;
  bytes: number;
  moderation_status?: 'approved' | 'rejected' | 'pending';
  tags?: string[];
}

export default async function VideoGallery() {
  const videos = await getGovernedVideos();

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 w-full'>
      <div className='col-span-full mb-4'>
        <h2 className='text-2xl font-bold tracking-tight'>
          Governance Dashboard
        </h2>
        <p className='text-muted-foreground text-sm'>
          {videos.length} videos managed by AI
        </p>
      </div>

      {videos.length === 0 && (
        <div className='col-span-full p-12 border border-dashed rounded-lg text-center bg-zinc-50 text-muted-foreground'>
          <p>
            No videos found in <code>governance/uploads</code>.
          </p>
        </div>
      )}

      {videos.map((video: VideoAsset) => {
        const status = video.moderation_status || 'pending';
        const tags = video.tags || [];

        const isSafe = status === 'approved';
        const isRejected = status === 'rejected';
        const isProcessing = status === 'pending';

        return (
          <Card
            key={video.public_id}
            className='p-4 overflow-hidden flex flex-col gap-4'
          >
            {/* --- PLAYER AREA --- */}
            <div className='aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-md overflow-hidden relative z-0 flex items-center justify-center border'>
              {isSafe && <VideoPlayer publicId={video.public_id} />}

              {isProcessing && (
                <div className='flex flex-col items-center gap-3 text-muted-foreground animate-pulse'>
                  <Loader2 className='h-8 w-8 animate-spin text-blue-500' />
                  <div className='text-sm font-medium'>
                    AI Moderation in Progress...
                  </div>
                </div>
              )}

              {isRejected && (
                <div className='flex flex-col items-center gap-2 text-red-600 bg-red-50 dark:bg-red-950/20 w-full h-full justify-center'>
                  <ShieldAlert className='h-10 w-10' />
                  <div className='text-sm font-bold'>Content Blocked</div>
                </div>
              )}
            </div>

            {/* --- METADATA --- */}
            <div className='space-y-4'>
              <div className='flex items-center justify-between border-b pb-2'>
                <span className='text-xs font-mono text-muted-foreground truncate w-32'>
                  {video.public_id.split('/').pop()}
                </span>
                {isSafe ? (
                  <Badge className='bg-green-100 text-green-800 hover:bg-green-100 border-green-200'>
                    ✅ Safe
                  </Badge>
                ) : isRejected ? (
                  <Badge variant='destructive'>⚠️ Rejected</Badge>
                ) : (
                  <Badge
                    variant='outline'
                    className='bg-yellow-50 text-yellow-700 border-yellow-200'
                  >
                    ⏳ Checking
                  </Badge>
                )}
              </div>

              {/* --- ALL TAGS DISPLAY --- */}
              {!isRejected && tags.length > 0 ? (
                <div className='space-y-1.5'>
                  <p className='text-[10px] uppercase font-bold text-muted-foreground tracking-wider'>
                    AI Detected Tags
                  </p>
                  <div className='flex flex-wrap gap-1.5'>
                    {tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant='secondary'
                        className='text-[10px] px-2 py-0.5 bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100'
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : (
                <div className='h-8 flex items-center'>
                  <span className='text-xs text-muted-foreground italic'>
                    {isRejected
                      ? 'Tags hidden for blocked content'
                      : 'No tags detected yet'}
                  </span>
                </div>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
