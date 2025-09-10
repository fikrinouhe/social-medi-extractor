import WebLinkDetective from '@/components/web-link-detective';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-grow flex flex-col items-center justify-center pt-12 px-4">
        <div className="z-10 w-full max-w-4xl">
          <div className="text-center">
            <div className="flex flex-col items-center justify-center gap-4 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="http://bestserviceiptv.co.uk/t/wp-content/uploads/2025/09/socialmedialextractorlogo.png"
                alt="Social Media Extractor Logo"
                className="w-24 h-auto"
                data-ai-hint="logo"
              />
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                Social Media Extractor
              </h1>
            </div>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Enter website URLs to automatically find and extract social media
              profile links from them.
            </p>
          </div>
        </div>

        <div className="w-full max-w-4xl mt-8">
          <WebLinkDetective />
        </div>
      </main>
      <footer className="w-full py-6 mt-12 bg-muted">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>
            Made With ❤️ By{' '}
            <a
              href="https://www.linkedin.com/in/nouhefikri/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Nouhe Fikri
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
