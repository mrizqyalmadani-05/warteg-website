import { Clock, MapPin, Wallet } from "lucide-react"

const features = [
  {
    icon: Wallet,
    title: "Harga Transparan",
    description:
      "Semua harga tertera jelas, tanpa kejutan. Rencanakan budget makan dengan mudah.",
  },
  {
    icon: Clock,
    title: "Update Harian",
    description:
      "Menu dan ketersediaan diperbarui setiap hari, jadi kamu tahu apa yang masih ada.",
  },
  {
    icon: MapPin,
    title: "Dekat & Cepat",
    description:
      "Cek menu dari mana saja, pesan untuk pickup, dan hemat waktu antrian.",
  },
]

export function AboutSection() {
  return (
    <section id="tentang" className="bg-card">
      <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-3 text-center">
          <span className="text-sm font-semibold text-accent">
            KENAPA WARTEG UWATUR
          </span>
          <h2 className="text-balance text-2xl font-semibold text-foreground md:text-3xl">
            Makan enak, hemat, dan tanpa ribet
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-4 border border-border bg-card p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center bg-secondary text-primary">
                <feature.icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
