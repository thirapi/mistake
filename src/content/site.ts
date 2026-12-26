import type { Block, Site } from '@/types/content'
import { campaign } from './media'

export const site: Site = {
  name: 'Mistake',
  title: 'Mistake, Doom Flipper sudah rilis',
  description: 'Toko resmi Mistake. Koleksi Doom Flipper bersama cocacobra: Trauma Tee, Marked Pants, Unclosed Cap, dan Outtag Socks.',
  header: {
    menu: [
      { label: 'Home', link: '/' },
      { label: 'Shop', link: '/shop' },
      { label: 'News', link: '/news' },
    ],
    announcement: {
      text: 'Diskon akhir tahun up to 50%, sampai 1 Januari',
      url: 'https://www.instagram.com/mistake.idn/p/DhXB1vduKpu/',
      until: '2027-01-02T00:00:00+07:00',
    },
  },
  footer: {
    menu: [
      { label: 'Shop', link: '/shop' },
      { label: 'News', link: '/news' },
    ],
    social: [
      { label: 'Instagram', link: 'https://www.instagram.com/mistake.idn' },
      { label: 'TikTok', link: 'https://www.tiktok.com/@mistake.idn' },
      { label: 'Shopee', link: 'https://shopee.co.id/mistake.idn' },
    ],
  },
  order: { instagram: 'https://ig.me/m/mistake.idn', shopee: 'https://shopee.co.id/mistake.idn' },
  // Contoh, belum dikonfirmasi Mistake.
  checkout: { payments: [{ id: 'qris', label: 'QRIS' }, { id: 'transfer', label: 'Transfer bank' }] },
}

export const home: Block[] = [
  {
    blockType: 'campaign',
    title: 'Doom Flipper',
    subtitle: 'cocacobra x mistake',
    panels: [
      { photo: campaign.gerbang, product: 'marked-pants' },
      { photo: campaign.traumaTee, product: 'trauma-tee' },
      { photo: campaign.unclosedCap, product: 'unclosed-cap' },
    ],
  },
  { blockType: 'productGrid', title: 'Semua sudah bisa dipesan' },
  {
    blockType: 'closeUp',
    photo: campaign.markedPants,
    title: 'Kobranya ada di saku belakang',
    text: 'Dibordir putih di atas hitam, dengan tag Mistake turun di sisi kaki dan label pink terselip di jahitan saku.',
    product: 'marked-pants',
  },
  { blockType: 'newsList', title: 'News', limit: 3 },
]
