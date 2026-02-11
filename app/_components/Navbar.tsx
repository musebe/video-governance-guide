import Link from 'next/link';
import { Button } from '@/components/ui/button';

/**
 * Global Navigation.
 * Uses direct imports for Shadcn buttons to optimize bundle size.
 */
export function Navbar() {
  return (
    <nav className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur'>
      <div className='container flex h-16 items-center justify-between px-4 max-w-7xl mx-auto'>
        <Link href='/' className='font-bold text-xl tracking-tight'>
          Video<span className='text-primary'>Governance</span>
        </Link>
        <div className='flex gap-4 items-center'>
          <Link
            href='/video-pipeline'
            className='text-sm font-medium hover:underline underline-offset-4'
          >
            The Guide
          </Link>
          <Button variant='outline' size='sm'>
            GitHub Source
          </Button>
        </div>
      </div>
    </nav>
  );
}
