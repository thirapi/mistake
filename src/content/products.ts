import type { Product } from '@/types/content'
import { campaign, products as p } from './media'

const collection = 'Doom Flipper'

// Nama dan harga dari caption Instagram @mistake.idn, 18 Desember 2026. Ukuran dari Shopee, 26 Desember 2026.
export const products: Product[] = [
  {
    slug: 'trauma-tee',
    keywords: ['kaus', 'kaos', 'baju', 'tshirt', 't-shirt', 'hitam'],
    name: 'Trauma Tee',
    collection,
    price: 200000,
    description: 'Kaus hitam dengan gambar si kupluk yang membaca buku Trauma ditemani kucingnya.',
    details: ['Sablon besar di dada', 'Tag Mistake kecil di punggung atas', 'Potongan boxy, lengan jatuh sampai siku'],
    photos: [p.teeDepan, p.teeBelakang],
    worn: [campaign.traumaTee, campaign.topiDekat],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'marked-pants',
    keywords: ['celana', 'jeans', 'hitam'],
    name: 'Marked Pants',
    collection,
    price: 345000,
    description: 'Celana panjang hitam berpotongan lurus lebar, ditandai bordir di saku dan kaki.',
    details: ['Bordir kobra di saku belakang kanan', 'Tag Mistake di sisi kaki dan pinggang belakang', 'Label pink di jahitan saku'],
    photos: [p.pantsDepan, p.pantsBelakang],
    worn: [campaign.markedPants, campaign.gerbang],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'unclosed-cap',
    keywords: ['topi', 'hat', 'navy', 'biru'],
    name: 'Unclosed Cap',
    collection,
    price: 185000,
    description: 'Topi navy dengan tulisan cobra di depan dan si kupluk di belakang.',
    details: ['Bordir garis tebal di panel depan', 'Gambar si kupluk di dekat pengait belakang', 'Label pink di sisi belakang'],
    photos: [p.capDepan, p.capSamping],
    worn: [campaign.unclosedCap, campaign.topiDekat],
  },
  {
    slug: 'outtag-socks',
    keywords: ['kaus kaki', 'kaos kaki', 'sock'],
    name: 'Outtag Socks',
    collection,
    price: 55000,
    description: 'Kaus kaki panjang dengan tulisan cobra memanjang di betis. Ada hitam dan putih.',
    details: ['Tulisan dirajut, bukan disablon', 'Datang dalam kemasan Doom Flipper', 'Harga untuk satu pasang'],
    photos: [p.socks, p.socksHitam, p.socksPutih],
    worn: [],
    colors: [
      { id: 'hitam', label: 'Hitam', photo: 1 },
      { id: 'putih', label: 'Putih', photo: 2 },
    ],
  },
]
