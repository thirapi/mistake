'use client'

import { useEffect, useState } from 'react'

/** Situs statis tidak tahu tanggal hari ini, jadi masa berlakunya dicek di browser. */
export function Announcement({ text, url, until }: { text: string; url: string; until: string }) {
  const [expired, setExpired] = useState(false)
  useEffect(() => setExpired(Date.now() >= Date.parse(until)), [until])
  if (expired) return null
  return (
    <a href={url} target="_blank" rel="noreferrer" className="flex min-h-9 items-center justify-center bg-ink px-4 py-1.5 text-center text-sm text-balance font-semibold text-paper hover:underline">
      {text}
    </a>
  )
}
