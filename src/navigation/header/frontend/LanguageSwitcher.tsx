'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Globe, Check, ChevronDown } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

import { setLocaleCookie } from '@/actions/locale'

export type LocaleCode = 'en-IN' | 'en-US' | 'es-ES'

export const LOCALES: { code: LocaleCode; label: string; flag: string }[] = [
  { code: 'en-IN', label: 'English (IN)', flag: '🇮🇳' },
  { code: 'en-US', label: 'English (US)', flag: '🇺🇸' },
  { code: 'es-ES', label: 'Español (ES)', flag: '🇪🇸' },
]

type LanguageSwitcherProps = {
  currentLocale?: string
  className?: string
}

export function LanguageSwitcher({ currentLocale = 'en-IN', className }: LanguageSwitcherProps) {
  const router = useRouter()
  const activeLocale = LOCALES.find((l) => l.code === currentLocale) || LOCALES[0]

  const handleLocaleChange = async (newLocale: LocaleCode) => {
    if (newLocale === currentLocale) return

    // Set cookie on client
    document.cookie = `payload_locale=${newLocale}; path=/; max-age=31536000; SameSite=Lax`

    // Call Next.js Server Action to set response cookie
    await setLocaleCookie(newLocale)

    // Update client HTML lang attribute
    document.documentElement.lang = newLocale

    // Refresh server components
    router.refresh()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={`bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-200 hover:text-white flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${className || ''}`}
        >
          <Globe className="h-4 w-4 text-slate-400" />
          <span>{activeLocale.flag} {activeLocale.label}</span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400 ml-0.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-[#0D1B2A] border-slate-800 text-slate-200 min-w-40 p-1 rounded-xl shadow-xl z-50">
        {LOCALES.map((loc) => {
          const isSelected = loc.code === currentLocale
          return (
            <DropdownMenuItem
              key={loc.code}
              onClick={() => handleLocaleChange(loc.code)}
              className={`flex items-center justify-between px-3 py-2 text-xs sm:text-sm rounded-lg cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-slate-800 text-white font-semibold'
                  : 'hover:bg-slate-800/60 hover:text-white text-slate-300'
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{loc.flag}</span>
                <span>{loc.label}</span>
              </span>
              {isSelected && <Check className="h-4 w-4 text-emerald-400 ml-2" />}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
