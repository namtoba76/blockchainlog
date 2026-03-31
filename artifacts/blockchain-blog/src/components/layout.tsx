import { Link, useLocation } from "wouter";
import { PenSquare } from "lucide-react";

const NAV_LINKS = [
  { label: "DeFi", href: "/?cat=DeFi" },
  { label: "Bitcoin", href: "/?cat=Bitcoin" },
  { label: "Ethereum", href: "/?cat=Ethereum" },
  { label: "NFT", href: "/?cat=NFT" },
  { label: "Phân tích", href: "/?cat=Phân tích" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      <header className="border-b border-border bg-white sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14 gap-6">
            <Link
              data-testid="link-home"
              href="/"
              className="flex items-center gap-2 shrink-0"
            >
              <div className="bg-primary text-white font-heading font-bold text-xl tracking-wide px-3 py-1 uppercase leading-none">
                BLOCKCHAIN
              </div>
              <span className="font-heading font-semibold text-xl text-foreground uppercase tracking-wide leading-none hidden sm:block">
                LOG
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1 flex-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-accent transition-colors uppercase tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              data-testid="link-new-post"
              href="/posts/new"
              className="flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2 hover:bg-primary/90 transition-colors uppercase tracking-wide shrink-0"
            >
              <PenSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Viết bài</span>
            </Link>
          </div>
        </div>

        <div className="border-t border-border md:hidden overflow-x-auto">
          <div className="flex items-center px-4 h-10 gap-1 min-w-max">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1 text-xs font-semibold text-muted-foreground hover:text-primary uppercase tracking-wide whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <footer className="border-t border-border py-8 bg-foreground text-background mt-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-white text-foreground font-heading font-bold text-sm tracking-wide px-2 py-0.5 uppercase">
              BLOCKCHAIN
            </div>
            <span className="font-heading font-semibold text-sm uppercase tracking-wide text-white/80">
              LOG
            </span>
          </div>
          <p className="text-white/50 text-xs">
            &copy; {new Date().getFullYear()} Blockchain Log &mdash; Tất cả quyền được bảo lưu.
          </p>
        </div>
      </footer>
    </div>
  );
}
