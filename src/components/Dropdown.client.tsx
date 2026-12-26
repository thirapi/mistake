'use client'

import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'

type Props<T extends string> = { label: string; value: T; options: { value: T; label: string }[]; onChange: (value: T) => void }

/** Pengganti <select>: menu di bawah tombol pada layar lebar, panel dari bawah layar di ponsel. */
export function Dropdown<T extends string>({ label, value, options, onChange }: Props<T>) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const id = useId()
  const current = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    list.current?.querySelector<HTMLElement>('[aria-selected=true]')?.focus({ preventScroll: true })
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  const close = () => { setOpen(false); button.current?.focus({ preventScroll: true }) }
  const choose = (next: T) => { onChange(next); close() }

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role=option]')]
    const at = items.indexOf(document.activeElement as HTMLElement)
    const to = { ArrowDown: Math.min(at + 1, items.length - 1), ArrowUp: Math.max(at - 1, 0), Home: 0, End: items.length - 1 }[e.key]
    if (to !== undefined) items[to].focus()
    else if (e.key === 'Enter' || e.key === ' ') choose(options[at].value)
    else if (e.key === 'Escape' || e.key === 'Tab') close()
    else return
    e.preventDefault()
  }

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current?.label}`}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true) } }}
        className="-mr-1 flex min-h-11 items-center gap-1.5 px-1 font-semibold whitespace-nowrap"
      >
        <span className="font-normal text-muted max-sm:hidden">{label}</span>
        {current?.label}
        <ChevronDown size={20} aria-hidden="true" className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div data-sheet="" className="sheet-shade fixed inset-0 z-40 bg-ink/45 sm:hidden" onClick={close} />
          <div className="sheet z-40 bg-paper max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:pt-5 max-sm:pb-[max(1rem,env(safe-area-inset-bottom))] sm:absolute sm:top-full sm:right-0 sm:mt-1 sm:w-60 sm:border sm:border-ink">
            <p id={id} className="px-4 pb-2 text-2xl font-bold tracking-[-0.03em] sm:sr-only">{label}</p>
            <ul ref={list} role="listbox" aria-labelledby={id} onKeyDown={onKeyDown}>
              {options.map((o) => (
                <li
                  key={o.value}
                  role="option"
                  tabIndex={-1}
                  aria-selected={o.value === value}
                  onClick={() => choose(o.value)}
                  className="flex min-h-14 cursor-pointer items-center justify-between px-4 text-lg outline-none select-none hover:bg-stage focus-visible:bg-stage active:bg-stage aria-selected:font-semibold sm:min-h-11 sm:text-base"
                >
                  {o.label}
                  {o.value === value && <Check size={20} aria-hidden="true" />}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}
