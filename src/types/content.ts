export type Photo = { src: string; alt: string; width: number; height: number; /** object-position saat foto dipotong */ focus?: string }

export type Link = { label: string; link: string }

/** Susunannya mengikuti template Exantara: header, footer, pages, store, blog. */
export type Site = {
  name: string
  title: string
  description: string
  header: { menu: Link[]; announcement?: { text: string; url: string; /** ISO, pengumuman hilang sendiri sesudah waktu ini */ until: string } }
  footer: { menu: Link[]; social: Link[] }
  order: { instagram: string; shopee: string }
}

export type Variant = { id: string; label: string; photo: number }

export type Product = {
  slug: string
  name: string
  collection: string
  /** Rupiah */
  price: number
  description: string
  details: string[]
  /** Foto pertama tampil di daftar, foto kedua saat kursor di atasnya. */
  photos: Photo[]
  worn: Photo[]
  colors?: Variant[]
  /** Kosong = belum ada data ukuran dari Mistake; pembeli diarahkan bertanya lewat DM. */
  sizes?: string[]
  /** true untuk barang yang perlu ukuran, walau daftarnya belum ada */
  needsSize?: boolean
}

export type Post = { slug: string; title: string; date: string; excerpt: string; cover: Photo; body: string[]; list?: { heading: string; rows: [string, string][] }; photos?: Photo[]; cta?: Link }

export type Block =
  | { blockType: 'campaign'; title: string; subtitle: string; cta: Link; panels: { photo: Photo; product: string }[] }
  | { blockType: 'productGrid'; title: string; text?: string }
  | { blockType: 'closeUp'; photo: Photo; title: string; text: string; product: string }
  | { blockType: 'newsList'; title: string; limit: number }
