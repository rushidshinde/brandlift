import React from 'react'
import '@/app/(frontend)/globals.css'
import {Playfair_Display, Montserrat, Roboto_Slab } from 'next/font/google'
import { HeaderNav } from '@/navigation/header/frontend'

const fontheading = Playfair_Display({
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ["normal","italic"],
  fallback: ["system-ui", "arial"],
  preload:true,
  display:'swap',
  subsets: ['latin'],
  variable: '--font-heading',
})
const fontss = Montserrat({
  weight: ["100","200","300","400","500","600","700","800","900"],
  style: ["normal","italic"],
  fallback: ["system-ui", "arial"],
  preload:true,
  display:'swap',
  subsets: ['latin'],
  variable: '--font-sans',
})


export const metadata = {
  title: 'Brandlift',
  description: 'Brandlift Frontend',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" >
      <body className={`${fontheading.className} ${fontss.className} antialiased`}>
        <main>{children}</main>
      </body>
    </html>
  )
}
