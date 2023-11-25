import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import prisma from '@/lib/prismadb'
import { ClerkProvider } from '@clerk/nextjs'

import './globals.css'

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
      {/* <PlanetScaleProvider> */}
        <html lang="en">
          <body 
            className={`${font.className}`}
          >
            {children}
          </body>
        </html>
      {/* </PlanetScaleProvider> */}
    </ClerkProvider>  
  )
}
