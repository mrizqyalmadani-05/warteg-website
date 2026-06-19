import Link from "next/link"

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Kalkulator", href: "#kalkulator" },
  { label: "Tentang", href: "#tentang" },
  { label: "Lokasi", href: "#lokasi" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-[71px] border-b border-border bg-card shadow-[rgba(216,209,200,0.7)_0px_1px_3px_0px]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center bg-primary text-sm font-bold text-primary-foreground">
            WU
          </span>
          <span className="text-lg font-semibold tracking-tight text-foreground">
            Warteg Uwatur
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-base text-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#kalkulator"
          className="h-9 bg-primary px-4 text-sm font-medium leading-9 text-primary-foreground transition-colors hover:opacity-90"
        >
          Pesan Sekarang
        </a>
      </div>
    </header>
  )
}
