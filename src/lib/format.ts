export const rupiah = (value: number) => `Rp${value.toLocaleString('id-ID')}`
export const tanggal = (iso: string) => new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
export const isExternal = (link: string) => /^https?:/.test(link)
