import type { Metadata } from 'next';
import { Poppins, DM_Sans } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';

import './globals.css';
import { ToastProvider } from '@/providers/toast-provider';
import Footer from '@/components/store-components/Footer';
import Navbar from '@/components/store-components/navbar/Navbar';

// const font = DM_Sans({ subsets: ['latin'] });

const font = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'TerraCove',
  description: 'Ecommerce website for ecologically friendly products',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang='en'>
        <body className={font.className}>
          <Navbar />
          <ToastProvider />
          {/* <ModalProvider /> */}
          {children}
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
