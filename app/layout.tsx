import type { Metadata } from 'next'
import { Josefin_Sans } from 'next/font/google'
import prisma from '@/lib/prismadb'
import { ClerkProvider } from '@clerk/nextjs'

import './globals.css'

const inter = Josefin_Sans({ subsets: ['latin'] })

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
          className={`${inter.className}`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>  
  )
}
