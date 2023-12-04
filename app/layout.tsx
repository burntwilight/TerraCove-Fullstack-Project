import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import { ClerkProvider, auth } from '@clerk/nextjs'

import './globals.css'
import Navbar from '@/components/store-components/navbar/Navbar'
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

  const adds = [
    { title: 'shop our best sellers', link: '/collections/best-sellers' },
    { title: 'free deliveries on orders over $60', link: '/api/payment' },
  ]

  return (
    <ClerkProvider>
      <html lang="en">
        <body 
          className={`${font.className}`}
        >
          <Navbar
            adds={adds} 

          />
            {children}
          <Footer />
        </body>
      </html>
    </ClerkProvider>  
  )
}
