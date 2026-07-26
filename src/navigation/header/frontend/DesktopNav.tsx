import React from 'react'
import { Header } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { NavLink } from './NavLink'

type DesktopNavProps = {
  navLinks: Header['navLinks']
  currentLocale?: string
}

export function DesktopNav({ navLinks, currentLocale }: DesktopNavProps) {
  if (!navLinks || navLinks.length === 0) return null

  return (
    <nav className="hidden xl:block">
      <ul className="flex items-center gap-1">
        {navLinks.map((l0, idx) => (
          <li key={idx} className="relative group/l0">
            <div className="flex items-center gap-1 py-4 text-sm font-medium transition-colors cursor-pointer">
              {/* Top-level nav link with active state */}
              <NavLink
                link={l0.link}
                showActiveState
                locale={currentLocale}
                className="px-3 py-1.5 rounded-full text-sm font-medium text-neutral-600 hover:text-neutral-950 transition-colors duration-200"
                activeClassName="bg-neutral-100 text-neutral-950 font-semibold"
              />
              {l0.l1Items && l0.l1Items.length > 0 && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ml-0.5 text-neutral-400 opacity-70"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              )}
            </div>

            {/* L1 Dropdown */}
            {l0.l1Items && l0.l1Items.length > 0 && (
              <div className="absolute top-full left-0 hidden group-hover/l0:block min-w-60 bg-white/95 backdrop-blur-md border border-neutral-200/80 rounded-xl shadow-xl z-50 py-2">
                <ul className="flex flex-col">
                  {l0.l1Items.map((l1, idx1) => (
                    <li key={idx1} className="relative group/l1">
                      <div className="flex items-center justify-between px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition-colors cursor-pointer">
                        <CMSLink {...l1.link} locale={currentLocale} />
                        {l1.l2Items && l1.l2Items.length > 0 && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="-rotate-90 text-neutral-400 opacity-70"
                          >
                            <polyline points="6 9 12 15 18 9"></polyline>
                          </svg>
                        )}
                      </div>

                      {/* L2 Dropdown */}
                      {l1.l2Items && l1.l2Items.length > 0 && (
                        <div className="absolute top-0 left-full hidden group-hover/l1:block min-w-60 bg-white/95 backdrop-blur-md border border-neutral-200/80 rounded-xl shadow-xl z-50 py-2 ml-0.5">
                          <ul className="flex flex-col">
                            {l1.l2Items.map((l2, idx2) => (
                              <li key={idx2} className="relative group/l2">
                                <div className="flex items-center justify-between px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition-colors cursor-pointer">
                                  <CMSLink {...l2.link} locale={currentLocale} />
                                  {l2.l3Items && l2.l3Items.length > 0 && (
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="14"
                                      height="14"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="-rotate-90 text-neutral-400 opacity-70"
                                    >
                                      <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                  )}
                                </div>

                                {/* L3 Dropdown */}
                                {l2.l3Items && l2.l3Items.length > 0 && (
                                  <div className="absolute top-0 left-full hidden group-hover/l2:block min-w-60 bg-white/95 backdrop-blur-md border border-neutral-200/80 rounded-xl shadow-xl z-50 py-2 ml-0.5">
                                    <ul className="flex flex-col">
                                      {l2.l3Items.map((l3, idx3) => (
                                        <li key={idx3} className="relative group/l3">
                                          <div className="flex items-center justify-between px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 transition-colors cursor-pointer">
                                            <CMSLink {...l3.link} locale={currentLocale} />
                                            {l3.l4Items && l3.l4Items.length > 0 && (
                                              <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className="-rotate-90 opacity-60"
                                              >
                                                <polyline points="6 9 12 15 18 9"></polyline>
                                              </svg>
                                            )}
                                          </div>

                                          {/* L4 Dropdown */}
                                          {l3.l4Items && l3.l4Items.length > 0 && (
                                            <div className="absolute top-0 left-full hidden group-hover/l3:block min-w-60 bg-[#0D1B2A] border border-slate-800 rounded-md shadow-xl z-50 py-2 ml-0.5">
                                              <ul className="flex flex-col">
                                                {l3.l4Items.map((l4, idx4) => (
                                                  <li key={idx4}>
                                                    <div className="flex items-center px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer">
                                                      <CMSLink {...l4.link} locale={currentLocale} />
                                                    </div>
                                                  </li>
                                                ))}
                                              </ul>
                                            </div>
                                          )}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
