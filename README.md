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
| `src/store` | Keranjang, checkout, detail produk, urutan |

## Pencarian dan login

Pencarian ada di `src/Header/Search.client.tsx`, dan mencari di nama, koleksi, warna, deskripsi, serta `keywords` produk.
`/login` masih pratinjau dan tidak menyimpan apa pun. Susunannya mengikuti login pembeli Exantara (email, password, Google).

## Pemesanan

Produk, keranjang, lalu `/checkout` (alamat, pengiriman, pembayaran). Checkout masih pratinjau: data tidak disimpan atau dikirim,
dan langkah terakhir menyalin pesanan untuk DM Instagram. Saat backend siap, ganti `setDone(true)` di `Checkout.client.tsx`
dengan pembuatan pesanan, dan hapus pemberitahuan pratinjaunya. Pilihan pembayaran di `site.ts` masih contoh.

## Perlu dari Mistake

- Metode pembayaran, kurir, dan ongkir untuk checkout.
- Harga setelah diskon akhir tahun per barang. Sekarang yang tampil harga normal; pengumuman diskon hilang sendiri 2 Januari 2027.
- Bahan dan perawatan. Keterangan produk sekarang ditulis dari yang terlihat di foto.
- File logo asli. `Logo.tsx` dijiplak dari foto profil Linktree.
- Foto resolusi asli untuk halaman News; yang dipakai diambil dari Instagram.

## Memindahkan ke Exantara

1. `site.header`, `site.footer` ke header dan footer template; `home` ke `pages[0].components` (`blockType` menjadi `styleId`).
2. `products.ts` ke store, `posts.ts` ke blog.
3. Ganti isi fungsi di `src/lib/content.ts`; komponen tidak berubah. Checkout pratinjau diganti checkout Exantara.
