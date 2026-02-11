import { Suspense } from 'react'; // Required for loading states
import { Navbar } from './_components/Navbar';
import { Footer } from './_components/Footer';
import InteractivePipeline from './_components/InteractivePipeline';
import VideoGallery from './_components/VideoGallery'; // Import the Gallery

/**
 * Technical Guide Landing Page.
 * Integrates the Uploader (Client) and the Dashboard (Server).
 */
export default function Home() {
  return (
    <div className='flex flex-col min-h-screen'>
      <Navbar />

      <main className='flex-1 container max-w-7xl mx-auto px-6 py-24 space-y-20'>
        {/* Section 1: The "Hero" (Title + Uploader) */}
        <div className='grid lg:grid-cols-2 gap-16 items-start'>
          <div className='space-y-6 text-left sticky top-24'>
            <h1 className='text-5xl font-extrabold tracking-tighter sm:text-6xl'>
              Automating Video Governance with{' '}
              <span className='text-primary'>Next.js 16</span>
            </h1>
            <p className='text-xl text-muted-foreground leading-relaxed'>
              Eliminate manual moderation bottlenecks. Build an Agentic Video
              Pipeline using Cloudinary.
            </p>
          </div>

          {/* Client Component: The Interactive Uploader */}
          <InteractivePipeline />
        </div>

        {/* Section 2: The Governance Dashboard (Server Component) */}
        <div className='w-full border-t pt-16'>
          <div className='flex flex-col gap-6'>
            <div className='flex items-center justify-between'>
              <h2 className='text-3xl font-bold tracking-tight'>
                Live Governance Feed
              </h2>
              <span className='text-sm text-muted-foreground'>
                Showing existing assets from Cloudinary
              </span>
            </div>

            {/* Suspense handles the async data fetching gracefully */}
            <Suspense
              fallback={
                <div className='text-center py-20 text-muted-foreground animate-pulse'>
                  Loading Governance Data...
                </div>
              }
            >
              <VideoGallery />
            </Suspense>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
