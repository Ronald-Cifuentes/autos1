import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Valorar mi usado',
  description: 'Cuéntanos sobre tu vehículo. Te daremos una estimación preliminar sin compromiso.',
};

export default function TradeInLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
