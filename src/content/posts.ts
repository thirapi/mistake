import type { Post } from '@/types/content'
import { campaign, news } from './media'

// Diringkas dari unggahan Instagram @mistake.idn. Tanggal = tanggal unggahan.
export const posts: Post[] = [
  {
    slug: 'doom-flipper',
    title: 'Doom Flipper, bersama cocacobra',
    date: '2026-12-18',
    excerpt: 'Empat barang, semuanya sudah bisa dipesan.',
    cover: campaign.topiDekat,
    body: ['Koleksi penutup 2026, hasil kolaborasi cocacobra dan Mistake. Semua barang sudah tersedia dan bisa dipesan lewat DM.'],
    list: {
      heading: 'Isi koleksi',
      rows: [
        ['Trauma Tee', 'Rp200.000'],
        ['Unclosed Cap', 'Rp185.000'],
        ['Marked Pants', 'Rp345.000'],
        ['Outtag Socks', 'Rp55.000'],
      ],
    },
    photos: [news.doomFlipper, campaign.gerbang],
    cta: { label: 'Lihat koleksi', link: '/shop' },
  },
  {
    slug: 'flick-and-drop',
    title: 'Dua malam Flick and Drop',
    date: '2026-09-09',
    excerpt: 'Fingerboard, musik, dan rilis Mistake x Sailor di Sailor Store.',
    cover: news.flickAndDrop,
    body: [
      'Flick and Drop berlangsung 28 dan 29 Agustus 2026 di Sailor Store. Hari pertama soft release Mistake x Sailor, dengan musik dari MACSS.',
      'Hari kedua giliran Game of Skate fingerboard dan permainan lain, dengan musik dari MADMAXXX. Terima kasih untuk semua yang datang.',
    ],
    photos: [news.flickPoster],
  },
  {
    slug: 'ride-your-mistake',
    title: 'Ride your Mistake',
    date: '2026-08-15',
    excerpt: 'Papan fingerboard Mistake tersedia di Shopee.',
    cover: news.fingerboard,
    body: ['Papan fingerboard dengan dua gambar: logo Mistake di atas hitam dan tag kuning di atas putih. Tersedia di Shopee.'],
    cta: { label: 'Buka Shopee', link: 'https://shopee.co.id/mistake.idn' },
  },
  {
    slug: 'boys-of-downtown',
    title: 'Boys of Downtown, Mistake x Sailor',
    date: '2026-08-11',
    excerpt: 'Dua kaus, satu sling bag, kaus kaki, dan papan fingerboard.',
    cover: news.boys,
    body: ['Kolaborasi dengan Sailor. Pre-order ditutup 14 Agustus 2026, lalu barangnya dibawa ke Flick and Drop.'],
    list: {
      heading: 'Harga saat rilis',
      rows: [
        ['Tee', 'Rp200.000'],
        ['Sling bag', 'Rp160.000'],
        ['Socks', 'Rp60.000'],
        ['Pin button pack', 'Rp35.000'],
        ['Fingerboard deck', 'Rp250.000'],
      ],
    },
    photos: [news.boysProduk],
  },
  {
    slug: 'bricks-tee',
    title: 'Bricks Tee',
    date: '2026-04-11',
    excerpt: 'Kaus putih “Build brick by brick”.',
    cover: news.bricks,
    body: ['Kaus putih dengan tulisan “Stop wishing for a better life, build brick by brick”.'],
    cta: { label: 'Buka Shopee', link: 'https://shopee.co.id/mistake.idn' },
  },
]
