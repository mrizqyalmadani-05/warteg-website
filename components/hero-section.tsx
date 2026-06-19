import Image from "next/image"

export function HeroSection() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-8 md:py-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            <span className="h-2 w-2 rounded-full bg-primary-foreground" />
            Menu diperbarui setiap hari
          </span>
          <h1 className="text-balance text-3xl font-semibold leading-tight md:text-5xl">
            Menu warteg hari ini, harga jelas, langsung dari dapur.
          </h1>
          <p className="max-w-md text-pretty leading-relaxed text-primary-foreground/80">
            Cek menu, harga, dan ketersediaan Warteg Uwatur sebelum kamu datang.
            Praktis untuk pekerja kantoran dan mahasiswa yang ingin makan cepat
            dan hemat.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#menu"
              className="h-11 bg-card px-6 text-sm font-medium leading-[44px] text-primary transition-colors hover:opacity-90"
            >
              Lihat Menu Hari Ini
            </a>
            <a
              href="#kalkulator"
              className="h-11 border border-primary-foreground/40 px-6 text-sm font-medium leading-[44px] text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Hitung Total Belanja
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
          <Image
            src="/images/warteg-hero.png"
            alt="Etalase warteg berisi aneka masakan rumahan"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  )
}
