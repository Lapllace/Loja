import type { Metadata } from 'next';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import { StorefrontHome } from '@/components/sections/StorefrontHome';

export const metadata: Metadata = {
  description:
    'Lojas de Feira de Santana num lugar só: compre de quem é daqui, com entrega na cidade ou retirada na loja.',
  alternates: { canonical: '/' },
};

// A raiz também entrega a home da vitrine; /loja continua disponível.
export const revalidate = 60;

export default function Home() {
  return (
    <StorefrontShell>
      <StorefrontHome />
    </StorefrontShell>
  );
}
