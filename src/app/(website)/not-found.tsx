import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
      <h1 className="text-5xl md:text-7xl">Halaman ini tidak ada</h1>
      <Link href="/shop" className="btn">Ke Shop</Link>
    </div>
  )
}
