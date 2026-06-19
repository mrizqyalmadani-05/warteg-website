"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { Minus, Plus, Search, ShoppingBasket, X } from "lucide-react"
import {
  categories,
  formatRupiah,
  menuItems,
  type MenuCategory,
} from "@/lib/menu-data"

type Filter = "Semua" | MenuCategory

const filters: Filter[] = ["Semua", ...categories]

export function MenuExplorer() {
  const [activeFilter, setActiveFilter] = useState<Filter>("Semua")
  const [query, setQuery] = useState("")
  const [cart, setCart] = useState<Record<string, number>>({})

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchCategory =
        activeFilter === "Semua" || item.category === activeFilter
      const matchQuery = item.name
        .toLowerCase()
        .includes(query.trim().toLowerCase())
      return matchCategory && matchQuery
    })
  }, [activeFilter, query])

  function addItem(id: string) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
  }

  function removeItem(id: string) {
    setCart((prev) => {
      const next = { ...prev }
      const current = next[id] ?? 0
      if (current <= 1) {
        delete next[id]
      } else {
        next[id] = current - 1
      }
      return next
    })
  }

  const selectedEntries = Object.entries(cart)
    .map(([id, qty]) => ({
      item: menuItems.find((m) => m.id === id)!,
      qty,
    }))
    .filter((entry) => entry.item)

  const total = selectedEntries.reduce(
    (sum, { item, qty }) => sum + item.price * qty,
    0,
  )
  const itemCount = selectedEntries.reduce((sum, { qty }) => sum + qty, 0)

  return (
    <>
      <section id="menu" className="bg-card">
        <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-20">
          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-accent">MENU HARI INI</span>
            <h2 className="text-balance text-2xl font-semibold text-foreground md:text-3xl">
              Pilih lauk favoritmu
            </h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              Tambahkan menu ke kalkulator untuk menghitung total belanja
              sebelum memesan. Item yang habis ditandai dengan jelas.
            </p>
          </div>

          {/* Search */}
          <div className="mt-8 flex max-w-md items-center border border-input bg-card">
            <Search className="ml-4 h-5 w-5 text-muted-foreground" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari menu..."
              aria-label="Cari menu"
              className="h-12 w-full bg-transparent px-3 text-base text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>

          {/* Filters */}
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori">
            {filters.map((filter) => {
              const active = filter === activeFilter
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={
                    active
                      ? "h-9 bg-primary px-4 text-sm font-medium text-primary-foreground"
                      : "h-9 border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  }
                >
                  {filter}
                </button>
              )
            })}
          </div>

          {/* Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col border border-border bg-card shadow-[rgba(216,209,200,0.7)_0px_1px_3px_0px]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className={
                      item.available
                        ? "object-cover"
                        : "object-cover opacity-50 grayscale"
                    }
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span
                    className={
                      item.available
                        ? "absolute left-3 top-3 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground"
                        : "absolute left-3 top-3 bg-destructive px-3 py-1 text-xs font-semibold text-primary-foreground"
                    }
                  >
                    {item.available ? "Tersedia" : "Habis"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.name}
                      </h3>
                      <span className="text-sm text-muted-foreground">
                        {item.category}
                      </span>
                    </div>
                    <span className="whitespace-nowrap font-semibold text-primary">
                      {formatRupiah(item.price)}
                    </span>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    disabled={!item.available}
                    onClick={() => addItem(item.id)}
                    className="mt-2 flex h-10 items-center justify-center gap-2 bg-primary text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                    {item.available ? "Tambah" : "Tidak Tersedia"}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="mt-10 text-center text-muted-foreground">
              Menu tidak ditemukan. Coba kata kunci atau kategori lain.
            </p>
          )}
        </div>
      </section>

      {/* Calculator */}
      <section id="kalkulator" className="bg-secondary">
        <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div className="flex flex-col gap-3">
              <span className="text-sm font-semibold text-accent">
                KALKULATOR HARGA
              </span>
              <h2 className="text-balance text-2xl font-semibold text-foreground md:text-3xl">
                Hitung total belanjamu
              </h2>
              <p className="max-w-xl leading-relaxed text-muted-foreground">
                Atur jumlah tiap menu dan lihat total secara langsung. Cocok
                untuk mengatur budget makan harian.
              </p>
            </div>

            <div className="border border-border bg-card p-6 shadow-[rgba(216,209,200,0.7)_0px_1px_3px_0px]">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <ShoppingBasket className="h-5 w-5 text-primary" aria-hidden />
                  <h3 className="font-semibold text-foreground">Pesananmu</h3>
                </div>
                <span className="text-sm text-muted-foreground">
                  {itemCount} item
                </span>
              </div>

              {selectedEntries.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Belum ada menu dipilih. Tambahkan dari daftar menu di atas.
                </p>
              ) : (
                <ul className="flex flex-col divide-y divide-border">
                  {selectedEntries.map(({ item, qty }) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {item.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatRupiah(item.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Kurangi ${item.name}`}
                          onClick={() => removeItem(item.id)}
                          className="flex h-8 w-8 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
                        >
                          <Minus className="h-4 w-4" aria-hidden />
                        </button>
                        <span className="w-6 text-center text-sm font-medium text-foreground">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Tambah ${item.name}`}
                          onClick={() => addItem(item.id)}
                          className="flex h-8 w-8 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
                        >
                          <Plus className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <span className="font-medium text-foreground">Total</span>
                <span className="text-xl font-semibold text-primary">
                  {formatRupiah(total)}
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  disabled={selectedEntries.length === 0}
                  className="flex h-11 items-center justify-center bg-primary text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
                >
                  Pesan untuk Pickup
                </button>
                {selectedEntries.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCart({})}
                    className="flex h-9 items-center justify-center gap-1 text-sm text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <X className="h-4 w-4" aria-hidden />
                    Reset pilihan
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
