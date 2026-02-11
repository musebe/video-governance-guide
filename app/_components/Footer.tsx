/**
 * Global Footer.
 * Static JSX extracted for rendering efficiency.
 */
export function Footer() {
  return (
    <footer className='border-t py-12 bg-zinc-50 dark:bg-zinc-950'>
      <div className='container px-4 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6'>
        <p className='text-sm text-muted-foreground'>
          © 2026 Video Governance Guide. Built with Next.js 16 & Cloudinary.
        </p>
        <div className='flex gap-6 text-sm text-muted-foreground'>
          <a href='#' className='hover:text-foreground'>
            Privacy
          </a>
          <a href='#' className='hover:text-foreground'>
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
