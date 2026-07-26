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
          className={`bg-neutral-100/80 hover:bg-neutral-200/80 border-neutral-200 text-neutral-900 flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${className || ''}`}
        >
          <Image
            src={activeLocale.flagUrl}
            alt={activeLocale.alt}
            width={20}
            height={14}
            className="w-5 h-3.5 object-cover rounded-xs shrink-0"
          />
          <span>{activeLocale.label}</span>
          <ChevronDown className="h-3.5 w-3.5 text-neutral-400 ml-0.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-white/95 backdrop-blur-md border border-neutral-200 text-neutral-900 min-w-40 p-1.5 rounded-xl shadow-xl z-50">
        {LOCALES.map((loc) => {
          const isSelected = loc.code === currentLocale
          return (
            <DropdownMenuItem
              key={loc.code}
              onClick={() => handleLocaleChange(loc.code)}
              className={`flex items-center justify-between px-3 py-2 text-xs sm:text-sm rounded-lg cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-neutral-100 text-neutral-950 font-semibold'
                  : 'hover:bg-neutral-100 hover:text-neutral-950 text-neutral-700'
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
              {isSelected && <Check className="h-4 w-4 text-neutral-950 ml-2" />}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
