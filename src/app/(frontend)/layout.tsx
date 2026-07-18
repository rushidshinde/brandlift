import React from 'react'
import '@/app/(frontend)/globals.css'

export const metadata = {
  title: 'Brandlift',
  description: 'Brandlift Frontend',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
