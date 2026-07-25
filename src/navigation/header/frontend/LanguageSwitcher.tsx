'use client'

import React from 'react'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { Check, ChevronDown } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

import { setLocaleCookie } from '@/actions/locale'
import { formatLocalizedUrl, parseLocalePath, type TypedLocale } from '@/utilities/locale'

export type LocaleCode = TypedLocale

export const LOCALES: { code: LocaleCode; label: string; flagUrl: string; alt: string }[] = [
  { code: 'en-IN', label: 'English', flagUrl: '/flags/Flag_of_India.svg', alt: 'India' },
  { code: 'en-US', label: 'English', flagUrl: '/flags/Flag_of_United_States.svg', alt: 'United States' },
  { code: 'es-ES', label: 'Español', flagUrl: '/flags/Flag_of_Kingdom_of_Spain.svg', alt: 'Spain' },
]

type LanguageSwitcherProps = {
  currentLocale?: string
  className?: string
}

export function LanguageSwitcher({ currentLocale = 'en-IN', className }: LanguageSwitcherProps) {
  const router = useRouter()
  const pathname = usePathname()
  const activeLocale = LOCALES.find((l) => l.code === currentLocale) || LOCALES[0]

  const handleLocaleChange = async (newLocale: LocaleCode) => {
    if (newLocale === currentLocale) return

    // Calculate new localized URL path
    const { cleanPath } = parseLocalePath(pathname)
    const newTargetUrl = formatLocalizedUrl(cleanPath, newLocale)

    // Set cookie on client
    document.cookie = `payload_locale=${newLocale}; path=/; max-age=31536000; SameSite=Lax`

    // Call Next.js Server Action to set response cookie
    await setLocaleCookie(newLocale)

    // Update client HTML lang attribute
    document.documentElement.lang = newLocale

    // Push new route and refresh components
    router.push(newTargetUrl)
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
          <Image
            src={activeLocale.flagUrl}
            alt={activeLocale.alt}
            width={20}
            height={14}
            className="w-5 h-3.5 object-cover rounded-xs shrink-0"
          />
          <span>{activeLocale.label}</span>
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
              <span className="flex items-center gap-2.5">
                <Image
                  src={loc.flagUrl}
                  alt={loc.alt}
                  width={20}
                  height={14}
                  className="w-5 h-3.5 object-cover rounded-xs shrink-0"
                />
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
