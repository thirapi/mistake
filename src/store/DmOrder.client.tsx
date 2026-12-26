'use client'

import { useState } from 'react'

/** Salin teks pesanan, lalu buka DM Instagram. */
export function DmOrder({ text, url }: { text: string; url: string }) {
  const [copied, setCopied] = useState<'ya' | 'gagal'>()
  const copy = async () => {
    // navigator.clipboard tidak ada di alamat http biasa; teksnya ditampilkan untuk disalin sendiri.
    try { await navigator.clipboard.writeText(text); setCopied('ya') } catch { setCopied('gagal') }
  }
  if (!copied) return <button type="button" onClick={copy} className="btn w-full">Salin pesanan untuk DM</button>
  return (
    <div role="status">
      {copied === 'ya'
        ? <p className="bg-tag px-3 py-2 font-semibold">Pesanan tersalin. Tempel di DM Instagram.</p>
        : <textarea readOnly value={text} rows={8} aria-label="Salin pesanan ini ke DM" className="w-full bg-stage p-3 text-[1rem]" onFocus={(e) => e.target.select()} />}
      <a href={url} target="_blank" rel="noreferrer" className="btn mt-3 w-full">Buka DM Mistake</a>
    </div>
  )
}
