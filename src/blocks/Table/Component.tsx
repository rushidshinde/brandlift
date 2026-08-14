'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from '@/components/ui/table'

import RichText from '@/components/RichText'
import type { TableBlock as TableBlockProps } from '@/payload-types'

export type { TableBlockProps }

const alignClasses: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

const fontWeightClasses: Record<string, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
}

export const TableBlock: React.FC<TableBlockProps> = ({
  sectionId,
  badgeText,
  heading,
  description,
  caption,
  columns,
  rows,
  enableFooter,
  footerCells,
  striped = false,
  bordered = true,
}) => {
  const colList = Array.isArray(columns) ? columns : []
  const rowList = Array.isArray(rows) ? rows : []
  const footerList = Array.isArray(footerCells) ? footerCells : []

  if (colList.length === 0) return null

  return (
    <section
      id={sectionId || undefined}
      className="py-16 md:py-24 bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white"
    >
      <div className="container">
        {/* Header Section */}
        {(badgeText || heading || description) && (
          <div className="mb-12 max-w-3xl">
            {badgeText && (
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                {badgeText}
              </p>
            )}
            {heading && (
              <h2 className="text-3xl font-semibold tracking-tighter md:text-5xl">
                {heading}
              </h2>
            )}
            {description && (
              <div className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 [&_p]:m-0">
                <RichText data={description} enableGutter={false} />
              </div>
            )}
          </div>
        )}

        {/* Responsive Table Wrapper */}
        <div className="relative w-full overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-xs dark:border-neutral-800 dark:bg-neutral-900">
          <Table className="w-full text-sm">
            {caption && <TableCaption>{caption}</TableCaption>}

            {/* Table Header */}
            <TableHeader className="bg-neutral-100/80 dark:bg-neutral-800/80">
              <TableRow className="border-b border-neutral-200 dark:border-neutral-800">
                {colList.map((col, index) => {
                  const alignClass = alignClasses[col.align || 'left'] || 'text-left'
                  const weightClass = fontWeightClasses[col.fontWeight || 'medium'] || 'font-medium'
                  const wrapClass = col.wrapText === false ? 'whitespace-nowrap' : 'whitespace-normal'
                  const widthStyle = col.width ? { width: col.width, minWidth: col.width } : undefined

                  return (
                    <TableHead
                      key={col.id || index}
                      style={widthStyle}
                      className={cn(
                        'py-4 px-4 font-medium text-neutral-900 dark:text-neutral-100',
                        alignClass,
                        weightClass,
                        wrapClass,
                        bordered && 'border-r last:border-r-0 border-neutral-200 dark:border-neutral-800',
                      )}
                    >
                      {col.label}
                    </TableHead>
                  )
                })}
              </TableRow>
            </TableHeader>

            {/* Table Body */}
            <TableBody>
              {rowList.map((row, rowIndex) => {
                const isEven = rowIndex % 2 === 0
                const rowCells = Array.isArray(row.cells) ? row.cells : []

                return (
                  <TableRow
                    key={row.id || rowIndex}
                    className={cn(
                      'border-b border-neutral-200 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/50',
                      striped && !isEven && 'bg-neutral-50/60 dark:bg-neutral-800/30',
                    )}
                  >
                    {colList.map((col, colIndex) => {
                      const cell = rowCells[colIndex]
                      const cellAlign = cell?.align || col.align || 'left'
                      const alignClass = alignClasses[cellAlign] || 'text-left'

                      const cellWeight = cell?.fontWeight || col.fontWeight || 'normal'
                      const weightClass = fontWeightClasses[cellWeight] || 'font-normal'

                      const wrapClass = col.wrapText === false ? 'whitespace-nowrap' : 'whitespace-normal'
                      const widthStyle = col.width ? { width: col.width, minWidth: col.width } : undefined

                      return (
                        <TableCell
                          key={cell?.id || colIndex}
                          style={widthStyle}
                          className={cn(
                            'py-3.5 px-4 text-neutral-700 dark:text-neutral-300',
                            alignClass,
                            weightClass,
                            wrapClass,
                            bordered && 'border-r last:border-r-0 border-neutral-200 dark:border-neutral-800',
                          )}
                        >
                          {cell?.content ?? ''}
                        </TableCell>
                      )
                    })}
                  </TableRow>
                )
              })}
            </TableBody>

            {/* Table Footer */}
            {enableFooter && (
              <TableFooter className="bg-neutral-100/90 dark:bg-neutral-800/90 border-t border-neutral-200 dark:border-neutral-800">
                <TableRow>
                  {colList.map((col, colIndex) => {
                    const footerCell = footerList[colIndex]
                    const alignClass = alignClasses[col.align || 'left'] || 'text-left'
                    const weightClass =
                      fontWeightClasses[footerCell?.fontWeight || 'semibold'] || 'font-semibold'
                    const wrapClass = col.wrapText === false ? 'whitespace-nowrap' : 'whitespace-normal'
                    const widthStyle = col.width ? { width: col.width, minWidth: col.width } : undefined

                    return (
                      <TableCell
                        key={footerCell?.id || colIndex}
                        style={widthStyle}
                        className={cn(
                          'py-3.5 px-4 text-neutral-900 dark:text-neutral-100',
                          alignClass,
                          weightClass,
                          wrapClass,
                          bordered && 'border-r last:border-r-0 border-neutral-200 dark:border-neutral-800',
                        )}
                      >
                        {footerCell?.content ?? ''}
                      </TableCell>
                    )
                  })}
                </TableRow>
              </TableFooter>
            )}
          </Table>
        </div>
      </div>
    </section>
  )
}

export default TableBlock
