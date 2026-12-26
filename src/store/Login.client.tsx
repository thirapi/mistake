'use client'

import { Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { useRef, useState, type FormEvent } from 'react'
import { fieldBox } from '@/components/field'
import { cn } from '@/lib/cn'
import { useCart } from './Cart.client'

const empty = { nama: '', email: '', password: '' }
type Data = typeof empty
type Errors = Partial<Record<keyof Data, string>>

/** Susunannya mengikuti login pembeli Exantara: email dan password, atau Google. Belum tersambung ke mana pun. */
export function Login() {
  const { count } = useCart()
  const [mode, setMode] = useState<'masuk' | 'daftar'>('masuk')
  const [data, setData] = useState(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [visible, setVisible] = useState(false)
  const [notice, setNotice] = useState<string>()
  const form = useRef<HTMLFormElement>(null)
  const register = mode === 'daftar'

  const change = (next: typeof mode) => { setMode(next); setErrors({}); setNotice(undefined) }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found: Errors = {}
    if (register && !data.nama.trim()) found.nama = 'Isi namamu.'
    if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) found.email = 'Isi alamat email yang lengkap.'
    if (data.password.length < (register ? 8 : 1)) found.password = register ? 'Pakai minimal 8 karakter.' : 'Isi password.'
    setErrors(found)
    setNotice(undefined)
    const first = (Object.keys(empty) as (keyof Data)[]).find((k) => found[k])
    if (first) return form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus()
    setData({ ...data, password: '' })
    setNotice(register ? 'Pendaftaran belum aktif, jadi akunmu belum dibuat.' : 'Login belum aktif, jadi kamu belum masuk.')
  }

  const field = (name: keyof Data) => ({
    id: name,
    name,
    value: data[name],
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-salah` : undefined,
    onChange: (e: { target: { value: string } }) => { setData({ ...data, [name]: e.target.value }); if (errors[name]) setErrors({ ...errors, [name]: undefined }) },
  })
  const error = (name: keyof Data) => errors[name] && <p id={`${name}-salah`} className="mt-1.5 text-sm text-[#c2185b]">{errors[name]}</p>

  return (
    <div className="mx-auto flex w-full max-w-[30rem] flex-col justify-center px-4 pt-8 pb-16 md:px-8 md:py-12">
      <h1 className="text-5xl md:text-6xl">{register ? 'Buat akun' : 'Masuk'}</h1>
      <p className="mt-4 bg-tag px-3 py-2">Pratinjau. Akun belum aktif, jadi jangan isi password aslimu.</p>

      <form ref={form} noValidate onSubmit={submit} className="mt-8 space-y-5">
        {register && <div><label htmlFor="nama" className="mb-1.5 block font-semibold">Nama</label><input {...field('nama')} autoComplete="name" className={cn(fieldBox, 'h-12')} />{error('nama')}</div>}
        <div><label htmlFor="email" className="mb-1.5 block font-semibold">Email</label><input {...field('email')} type="email" inputMode="email" autoComplete="email" className={cn(fieldBox, 'h-12')} />{error('email')}</div>
        <div>
          <label htmlFor="password" className="mb-1.5 block font-semibold">Password</label>
          <div className="relative">
            <input {...field('password')} type={visible ? 'text' : 'password'} autoComplete="off" className={cn(fieldBox, 'h-12 pr-13')} />
            <button type="button" onClick={() => setVisible(!visible)} aria-pressed={visible} aria-label="Tampilkan password" className="absolute inset-y-0 right-0 grid w-12 place-items-center">
              {visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
            </button>
          </div>
          {error('password')}
          {!register && <button type="button" onClick={() => setNotice('Reset password belum aktif.')} className="textlink mt-1 min-h-11">Lupa password?</button>}
        </div>
        <button type="submit" className="btn w-full">{register ? 'Buat akun' : 'Masuk'}</button>
      </form>

      <button type="button" onClick={() => setNotice('Login dengan Google belum aktif.')} className="btn-line mt-3 w-full gap-3">
        <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
        Lanjut dengan Google
      </button>

      <div role="status">{notice && <p className="mt-4 bg-stage px-4 py-3">{notice} Kamu tetap bisa belanja tanpa akun.</p>}</div>

      <div className="mt-6 flex flex-wrap justify-between gap-x-6">
        <button type="button" onClick={() => change(register ? 'masuk' : 'daftar')} className="textlink min-h-11 font-semibold">{register ? 'Sudah punya akun' : 'Buat akun baru'}</button>
        <Link href={count ? '/checkout' : '/shop'} className="textlink flex min-h-11 items-center">{count ? 'Checkout tanpa akun' : 'Belanja tanpa akun'}</Link>
      </div>
    </div>
  )
}
