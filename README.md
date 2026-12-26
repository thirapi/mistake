# Mistake

Situs toko untuk Mistake (@mistake.idn). Next.js 16, React 19, Tailwind 4, TypeScript.
Isinya masih di file, tetapi susunannya sudah mengikuti template Exantara (`header`, `footer`, `pages`, `store`, `blog`).

```bash
pnpm install
pnpm dev        # http://localhost:3200
```

## Pratinjau

https://thirapi.github.io/mistake/ terbit otomatis tiap push ke `main` (`.github/workflows/pages.yml`), tanpa diindeks mesin pencari.
`pnpm build:pages` membuat versi statisnya di `out/`, termasuk foto dalam beberapa ukuran.

## Susunan

| Folder | Isi |
|---|---|
| `src/content` | Teks, harga, foto: `site.ts`, `products.ts`, `posts.ts`, `media.ts` |
| `src/lib/content.ts` | Satu-satunya pintu data |
| `src/types/content.ts` | Bentuk data |
| `src/blocks` | Blok beranda, dipetakan lewat `blockType` di `RenderBlocks.tsx` |
| `src/store` | Keranjang, detail produk, urutan |

## Pemesanan

Mistake menerima pesanan lewat DM. Keranjang menyusun daftar pesanan, menyalinnya, lalu membuka DM Instagram. Belum ada pembayaran di situs.

## Perlu dari Mistake

- Ukuran Trauma Tee dan Marked Pants. Isi `sizes` di `products.ts`, pilihan ukuran langsung muncul.
- Harga setelah diskon akhir tahun per barang. Sekarang yang tampil harga normal; pengumuman diskon hilang sendiri 2 Januari 2027.
- Bahan dan perawatan. Keterangan produk sekarang ditulis dari yang terlihat di foto.
- File logo asli. `Logo.tsx` dijiplak dari foto profil Linktree.
- Foto resolusi asli untuk halaman News; yang dipakai diambil dari Instagram.

## Memindahkan ke Exantara

1. `site.header`, `site.footer` ke header dan footer template; `home` ke `pages[0].components` (`blockType` menjadi `styleId`).
2. `products.ts` ke store, `posts.ts` ke blog.
3. Ganti isi fungsi di `src/lib/content.ts`; komponen tidak berubah. Keranjang DM diganti checkout Exantara.
