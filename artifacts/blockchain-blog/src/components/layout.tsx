import { Link } from "wouter";
import { Terminal } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground flex flex-col">
      <header className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link data-testid="link-home" href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
            <Terminal className="w-6 h-6" />
            <span className="font-mono font-bold text-lg tracking-tight">BLOCKCHAIN_LOG</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link 
              data-testid="link-new-post"
              href="/posts/new" 
              className="text-sm font-mono bg-primary text-primary-foreground px-4 py-2 hover:bg-primary/90 transition-colors uppercase font-bold tracking-wider inline-flex items-center shadow-[0_0_10px_rgba(57,255,20,0.3)] hover:shadow-[0_0_15px_rgba(57,255,20,0.5)]"
            >
              [ VIẾT BÀI ]
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        {children}
      </main>
      <footer className="border-t border-border py-8 text-center text-muted-foreground font-mono text-xs mt-12 bg-card/30">
        &copy; {new Date().getFullYear()} BLOCKCHAIN_LOG. ALL RIGHTS RESERVED. <br/>
        ENCRYPTED & DECENTRALIZED.
      </footer>
    </div>
  );
}
