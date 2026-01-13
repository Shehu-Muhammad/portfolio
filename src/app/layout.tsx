import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteMetadata } from '@/lib/metadata';

export const metadata = siteMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className='bg-zinc-900 text-zinc-100 antialiased'>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
