import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppFloat } from '@/components/contact/whatsapp-float';
import { Providers } from '@/components/providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'AutoPremium | Concesionario de Autos Nuevos y Usados Certificados',
    template: '%s | AutoPremium',
  },
  description:
    'Encuentra tu próximo auto con confianza. Autos nuevos y usados certificados, precio transparente, financiación flexible y garantía. Reserva online, agenda prueba de manejo.',
  keywords: ['autos', 'concesionario', 'vehículos', 'usados certificados', 'financiación', 'trade-in'],
  openGraph: {
    type: 'website',
    locale: 'es_CL',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col bg-background text-foreground`} suppressHydrationWarning>
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
