"use client"

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { siteConfig } from '@/config/site'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <div className="container-safe flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-white">
          <div className="grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-slate-900">
            <Image src="/logo.png" alt="Logo" width={32} height={32} className="h-8 w-8 object-cover" />
          </div>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition hover:text-white ${isActive ? 'text-white' : 'text-slate-300'}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            )
          })}
          <Link
            href={siteConfig.telegramUrl}
            target="_blank"
            className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-medium text-slate-900 shadow-md transition hover:bg-emerald-400"
          >
            Join Telegram
          </Link>
        </nav>

        <button
          className="grid h-9 w-9 place-items-center rounded-md border border-slate-800 text-slate-300 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle Menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="container-safe grid gap-3 pb-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-2 text-sm transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link
              href={siteConfig.telegramUrl}
              target="_blank"
              className="rounded-md bg-emerald-500 px-3 py-2 text-center text-sm font-medium text-slate-900 shadow-md transition hover:bg-emerald-400"
              onClick={() => setOpen(false)}
            >
              Join Telegram
            </Link>
          </div>
        </div>
      )}
    </header>
  )
} 