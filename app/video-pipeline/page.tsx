import { Suspense } from 'react';
import { Card } from '@/components/ui/card';
import VideoGallery from '../_components/VideoGallery';
import InteractivePipeline from '../_components/InteractivePipeline';


/**
 * Main Video Governance Guide Page.
 * Demonstrates the automated tagging and moderation workflow.
 */
export default function VideoGovernancePage() {
  return (
    <main className='p-8 max-w-4xl mx-auto min-h-screen flex flex-col gap-12'>
      <header className='text-center space-y-4'>
        <h1 className='text-4xl font-extrabold tracking-tight lg:text-5xl'>
          Automating Video Governance
        </h1>
        <p className='text-xl text-muted-foreground'>
          Real-time AI Moderation and Tagging in Next.js 16.
        </p>
      </header>

      {/* Upload Section (Client Interactive) */}
      <section>
        <Card className='p-12 border-dashed flex flex-col items-center justify-center bg-zinc-50/50 dark:bg-zinc-900/50'>
          <Suspense fallback={<p>Loading Pipeline...</p>}>
            {/* Uses the client wrapper to avoid Server Component props error */}
            <InteractivePipeline />
          </Suspense>
        </Card>
      </section>

      {/* Results Section (Server Data Fetching) */}
      <section>
        <Suspense
          fallback={
            <div className='h-48 w-full animate-pulse bg-zinc-100 rounded-xl' />
          }
        >
          <VideoGallery />
        </Suspense>
      </section>
    </main>
  );
}
