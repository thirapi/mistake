import type { Photo } from '@/types/content'

const photo = (src: string, width: number, height: number, alt: string, focus?: string): Photo => ({ src: `/media/${src}.jpg`, width, height, alt, focus })

export const campaign = {
  gerbang: photo('campaign/gerbang', 2000, 2500, 'Trauma Tee dan Marked Pants dipakai di depan gerbang lipat kuning', '54% 70%'),
  traumaTee: photo('campaign/trauma-tee', 2000, 3000, 'Gambar depan Trauma Tee dari dekat', '50% 40%'),
  markedPants: photo('campaign/marked-pants', 2000, 2500, 'Bordir kobra di saku belakang Marked Pants', '50% 50%'),
  topiDekat: photo('campaign/topi-dekat', 2000, 2500, 'Unclosed Cap dan Trauma Tee dipakai bersama', '50% 36%'),
  unclosedCap: photo('campaign/unclosed-cap', 2000, 3000, 'Unclosed Cap dipakai dengan Trauma Tee', '50% 60%'),
}

const product = (name: string, alt: string) => photo(`products/${name}`, 1600, 2000, alt)

export const products = {
  teeDepan: product('trauma-tee-depan', 'Trauma Tee tampak depan'),
  teeBelakang: product('trauma-tee-belakang', 'Trauma Tee tampak belakang'),
  pantsDepan: product('marked-pants-depan', 'Marked Pants tampak depan'),
  pantsBelakang: product('marked-pants-belakang', 'Marked Pants tampak belakang'),
  capDepan: product('unclosed-cap-depan', 'Unclosed Cap tampak depan'),
  capSamping: product('unclosed-cap-samping', 'Unclosed Cap tampak depan dan belakang'),
  socks: product('outtag-socks', 'Outtag Socks hitam dan putih'),
  socksHitam: product('outtag-socks-hitam', 'Outtag Socks hitam'),
  socksPutih: product('outtag-socks-putih', 'Outtag Socks putih'),
}

export const news = {
  doomFlipper: photo('news/doom-flipper', 1800, 2248, 'Semua barang koleksi Doom Flipper'),
  flickAndDrop: photo('news/flick-and-drop', 1800, 1199, 'Peserta bermain fingerboard di Flick and Drop'),
  flickPoster: photo('news/flick-and-drop-poster', 1800, 2250, 'Poster Flick and Drop, 28 dan 29 Agustus 2026 di Sailor Store'),
  boys: photo('news/boys-of-downtown', 1800, 2400, 'Dua kaus Boys of Downtown dipakai', '50% 60%'),
  boysProduk: photo('news/boys-of-downtown-produk', 1080, 1350, 'Barang koleksi Boys of Downtown'),
  fingerboard: photo('news/fingerboard', 1800, 2250, 'Enam papan fingerboard Mistake di lengan'),
  bricks: photo('news/bricks-tee', 1440, 1797, 'Bricks Tee putih', '50% 40%'),
}
