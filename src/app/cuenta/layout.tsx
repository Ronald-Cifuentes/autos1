import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mi cuenta',
  description: 'Inicia sesión para guardar favoritos, ver solicitudes y gestionar tus reservas.',
};

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
