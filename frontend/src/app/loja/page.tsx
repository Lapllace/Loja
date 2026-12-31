import type { Metadata } from 'next';
import { StorefrontHome } from '@/components/sections/StorefrontHome';

export const metadata: Metadata = {
  title: 'Início',
  description:
    'Lojas de Feira de Santana num lugar só: compre de quem é daqui, com entrega na cidade ou retirada na loja.',
  alternates: { canonical: '/' },
};

// Home da vitrine (Server Component) — revalida a cada 60s.
export const revalidate = 60;

export default function LojaHomePage() {
  return <StorefrontHome />;
}
