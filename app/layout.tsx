import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'

import './globals.css'
import Footer from '@/components/store-components/Footer'

const font = DM_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TerraCove',
  description: 'Ecommerce website for recycled homemade products',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <ClerkProvider>
      <html lang="en">
        <body 
          className={`${font.className}`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>  
  )
}
