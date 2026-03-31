import { Link } from "wouter";
import { TrendingUp, TrendingDown } from "lucide-react";

const NAV_LINKS = [
  { label: "TIN TỨC", href: "/" },
  { label: "DeFi", href: "/?cat=DeFi" },
  { label: "BITCOIN", href: "/?cat=Bitcoin" },
  { label: "ETHEREUM", href: "/?cat=Ethereum" },
  { label: "NFT", href: "/?cat=NFT" },
  { label: "ALTCOIN", href: "/?cat=Altcoin" },
  { label: "PHÂN TÍCH", href: "/?cat=Phân tích" },
];

const TICKER_PRICES = [
  { symbol: "BTC", price: "100,247.00", change: "+2.14%", up: true },
  { symbol: "ETH", price: "3,842.50", change: "+1.89%", up: true },
  { symbol: "BNB", price: "612.63", change: "-0.43%", up: false },
  { symbol: "SOL", price: "183.35", change: "+3.21%", up: true },
  { symbol: "XRP", price: "1.33", change: "-1.90%", up: false },
  { symbol: "USDC", price: "0.9999", change: "+0.00%", up: true },
  { symbol: "DOGE", price: "0.1823", change: "+5.42%", up: true },
  { symbol: "ADA", price: "0.5621", change: "+1.37%", up: true },
  { symbol: "AVAX", price: "38.78", change: "-2.15%", up: false },
  { symbol: "LINK", price: "18.60", change: "+4.25%", up: true },
  { symbol: "DOT", price: "8.24", change: "-1.00%", up: false },
  { symbol: "UNI", price: "11.47", change: "+3.27%", up: true },
  { symbol: "MATIC", price: "0.8901", change: "+2.43%", up: true },
  { symbol: "LTC", price: "83.25", change: "-0.12%", up: false },
  { symbol: "ATOM", price: "9.66", change: "+1.41%", up: true },
];

function TickerItem({ item }: { item: typeof TICKER_PRICES[0] }) {
  return (
    <div className="flex items-center gap-2 px-6 shrink-0 border-r border-white/10">
      <span className="text-white font-semibold text-xs tracking-wide">{item.symbol}</span>
      <span className="text-white/80 text-xs font-mono">${item.price}</span>
      <span className={`text-xs font-semibold flex items-center gap-0.5 ${item.up ? "text-emerald-400" : "text-red-400"}`}>
        {item.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {item.change}
      </span>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-foreground flex flex-col">
      <header className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-center">
          <Link
            href="/"
            data-testid="link-home"
          >
            <span className="font-heading font-bold text-[22px] tracking-tight text-black leading-none select-none">
              blockchain<span className="text-gray-400 font-normal">log</span>
            </span>
          </Link>
        </div>

        <nav className="border-t border-border overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center h-10 gap-0 min-w-max">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-1 text-xs font-semibold tracking-widest text-muted-foreground hover:text-black transition-colors whitespace-nowrap border-r border-border last:border-r-0"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </header>

      <div className="bg-black overflow-hidden h-8 flex items-center">
        <div className="shrink-0 bg-black z-10 px-3 border-r border-white/20">
          <span className="text-white text-xs font-bold tracking-widest uppercase whitespace-nowrap">GIÁ COIN</span>
        </div>
        <div className="overflow-hidden flex-1 relative">
          <div className="ticker-track">
            {[...TICKER_PRICES, ...TICKER_PRICES].map((item, i) => (
              <TickerItem key={i} item={item} />
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border py-10 bg-black text-white mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-heading font-bold text-xl text-white tracking-tight leading-none">
                blockchain<span className="text-white/40 font-normal">log</span>
              </p>
              <p className="text-white/50 text-xs mt-1">Tin tức blockchain hàng đầu Việt Nam</p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-white/50">
              {NAV_LINKS.map(l => (
                <Link key={l.href} href={l.href} className="hover:text-white transition-colors tracking-widest uppercase">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 text-center text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Blockchain Log &mdash; Tất cả quyền được bảo lưu.
          </div>
        </div>
      </footer>
    </div>
  );
}
