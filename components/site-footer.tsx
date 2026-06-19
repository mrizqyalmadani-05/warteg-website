import { Clock, MapPin, Phone } from "lucide-react"

export function SiteFooter() {
  return (
    <footer id="lokasi" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:grid-cols-3 md:px-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center bg-card text-sm font-bold text-primary">
              WU
            </span>
            <span className="text-lg font-semibold">Warteg Uwatur</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/80">
            Masakan rumahan khas warteg dengan harga bersahabat. Menu segar
            setiap hari untuk pekerja dan mahasiswa.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-semibold">Lokasi & Kontak</h3>
          <p className="flex items-start gap-2 text-sm text-primary-foreground/80">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            Jl. Kemakmuran No. 12, Jakarta
          </p>
          <p className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            0812-3456-7890
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-semibold">Jam Buka</h3>
          <p className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <Clock className="h-4 w-4 shrink-0" aria-hidden />
            Senin – Sabtu, 07.00 – 21.00
          </p>
          <p className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <Clock className="h-4 w-4 shrink-0" aria-hidden />
            Minggu, 08.00 – 15.00
          </p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20">
        <div className="mx-auto max-w-[1440px] px-4 py-6 text-center text-sm text-primary-foreground/70 md:px-8">
          {"\u00A9"} {new Date().getFullYear()} Warteg Uwatur. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  )
}
