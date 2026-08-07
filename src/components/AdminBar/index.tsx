'use client'

import { PayloadAdminBar, type PayloadAdminBarProps } from '@payloadcms/admin-bar'
import { ArrowDownRight, ArrowUpLeft, ExternalLink, LogOut, UserCheck } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useCallback, useEffect, useState } from 'react'

import { cn } from '@/lib/utils'
import { getClientSideURL } from '@/utilities/getURL'

export type AdminBarProps = {
  adminBarProps?: PayloadAdminBarProps
}

export const AdminBar: React.FC<AdminBarProps> = (props) => {
  const { adminBarProps } = props
  const [user, setUser] = useState<any>(null)
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false)

  const router = useRouter()

  useEffect(() => {
    const storedState = localStorage.getItem('payload-admin-bar-open')
    if (storedState !== null) {
      setIsOpen(storedState === 'true')
    }
  }, [])

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev
      localStorage.setItem('payload-admin-bar-open', String(next))
      return next
    })
  }, [])

  const handleAuthChange = useCallback(
    (authUser: any) => {
      setUser(authUser)
      if (adminBarProps?.onAuthChange) {
        adminBarProps.onAuthChange(authUser)
      }
    },
    [adminBarProps],
  )

  const handleLogout = useCallback(async () => {
    try {
      setIsLoggingOut(true)
      await fetch('/api/users/logout', { method: 'POST' })
      setUser(null)
      router.refresh()
      window.location.reload()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      setIsLoggingOut(false)
    }
  }, [router])

  const showAdminBar = Boolean(user)

  return (
    <>
      {/* Invisible PayloadAdminBar for payload auth state detection */}
      <div className="hidden">
        <PayloadAdminBar
          {...adminBarProps}
          cmsURL={getClientSideURL()}
          onAuthChange={handleAuthChange}
        />
      </div>

      {/* Top-left corner toggle button */}
      {showAdminBar && (
        <button
          type="button"
          onClick={toggleOpen}
          aria-label={isOpen ? 'Collapse Admin Bar' : 'Expand Admin Bar'}
          className="fixed top-0 left-0 z-99999 flex h-10 w-10 items-center justify-center border-r border-b border-neutral-800 bg-[#1c1c1c] text-neutral-300 shadow-md transition-colors hover:bg-neutral-800 hover:text-white focus:outline-none"

        >
          {isOpen ? (
            <ArrowUpLeft className="h-4 w-4 text-neutral-300" />
          ) : (
            <ArrowDownRight className="h-4 w-4 text-neutral-300" />
          )}
        </button>
      )}

      {/* Fixed height (40px / h-10) minimal logged-in status drawer */}
      <div
        className={cn(
          'fixed top-0 left-0 right-0 z-99990 h-10 w-full transform border-b border-neutral-800 bg-[#1c1c1c] text-neutral-200 shadow-2xl transition-transform duration-200 ease-in-out',
          showAdminBar && isOpen ? 'translate-y-0' : '-translate-y-full',
        )}
      >
        <div className="flex h-full w-full items-center justify-between px-3 pl-12 text-xs sm:px-4 sm:pl-14">
          {/* Left: User status & email */}
          <div className="flex items-center gap-1.5 font-medium text-neutral-300 sm:gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="hidden text-neutral-400 sm:inline">Logged in as:</span>
            <span className="max-w-25 truncate font-semibold text-white min-[400px]:max-w-40 sm:max-w-none">
              {user?.email || 'Admin User'}
            </span>
          </div>

          {/* Right: Admin Panel link & Logout button */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/admin"
              title="Admin Panel"
              className="flex items-center gap-1 font-medium text-neutral-300 transition-colors hover:text-white sm:gap-1.5"
            >
              <span className="hidden sm:inline">Admin Panel</span>
              <span className="inline sm:hidden">Admin</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-70" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              title="Logout"
              className="flex items-center gap-1 rounded bg-neutral-800 px-2 py-1 text-xs font-medium text-red-400 transition-colors hover:bg-red-950/50 hover:text-red-300 focus:outline-none disabled:opacity-50 sm:gap-1.5 sm:px-2.5"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
            </button>
          </div>
        </div>
      </div>

    </>
  )
}

export default AdminBar
