export type MenuCategory = "Makanan Utama" | "Lauk" | "Sayur" | "Minuman"

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string
  available: boolean
}

export const categories: MenuCategory[] = [
  "Makanan Utama",
  "Lauk",
  "Sayur",
  "Minuman",
]

export const menuItems: MenuItem[] = [
  {
    id: "rendang",
    name: "Rendang Daging",
    description: "Daging sapi empuk dimasak rempah santan khas.",
    price: 12000,
    category: "Makanan Utama",
    image: "/images/dish-rendang.png",
    available: true,
  },
  {
    id: "ayam-goreng",
    name: "Ayam Goreng",
    description: "Ayam goreng renyah bumbu kuning gurih.",
    price: 10000,
    category: "Makanan Utama",
    image: "/images/dish-ayam.png",
    available: true,
  },
  {
    id: "tempe-tahu",
    name: "Tempe & Tahu Goreng",
    description: "Tempe dan tahu goreng hangat, pasangan nasi sempurna.",
    price: 3000,
    category: "Lauk",
    image: "/images/dish-tempe.png",
    available: true,
  },
  {
    id: "telur-balado",
    name: "Telur Balado",
    description: "Telur rebus dengan sambal balado pedas manis.",
    price: 5000,
    category: "Lauk",
    image: "/images/dish-tempe.png",
    available: false,
  },
  {
    id: "sayur-asem",
    name: "Sayur Asem",
    description: "Sayur kuah asam segar dengan aneka sayuran.",
    price: 4000,
    category: "Sayur",
    image: "/images/dish-sayur.png",
    available: true,
  },
  {
    id: "tumis-kangkung",
    name: "Tumis Kangkung",
    description: "Kangkung tumis bawang putih, gurih dan segar.",
    price: 4000,
    category: "Sayur",
    image: "/images/dish-sayur.png",
    available: true,
  },
  {
    id: "es-teh",
    name: "Es Teh Manis",
    description: "Teh manis dingin menyegarkan, teman makan siang.",
    price: 3000,
    category: "Minuman",
    image: "/images/dish-es-teh.png",
    available: true,
  },
  {
    id: "es-jeruk",
    name: "Es Jeruk",
    description: "Perasan jeruk segar dengan es batu.",
    price: 5000,
    category: "Minuman",
    image: "/images/dish-es-teh.png",
    available: false,
  },
]

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value)
}
