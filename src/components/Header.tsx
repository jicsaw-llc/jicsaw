import Link from "next/link";
import { Mark } from "./Mark";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" aria-label="Jicsaw home" className="flex items-center gap-2.5">
          <Mark size={26} />
          <span className="text-[15px] font-semibold tracking-[0.18em]">JICSAW</span>
        </Link>
        <nav className="flex items-center gap-1 text-[15px] font-medium">
          <Link href="/products" className="rounded-full px-3.5 py-2 hover:bg-black/5">
            Products
          </Link>
          <Link href="/#about" className="rounded-full px-3.5 py-2 hover:bg-black/5">
            About
          </Link>
          <Link href="/#contact" className="hidden rounded-full px-3.5 py-2 hover:bg-black/5 sm:inline-block">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
