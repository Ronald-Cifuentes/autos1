import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Financiación',
  description: 'Calcula tu cuota mensual y solicita preaprobación de crédito en minutos.',
};

export default function FinancingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
