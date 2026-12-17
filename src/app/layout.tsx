import type { Metadata } from 'next';
import localFont from 'next/font/local';
import StyledComponentsRegistry from '@/lib/registry';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const nunito = localFont({
  src: '../fonts/nunito-latin-wght-normal.woff2',
  weight: '200 1000',
  display: 'swap',
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'Lacrei Saúde — cuidado com acolhimento',
  description: 'Encontre atendimento em saúde com segurança, respeito e inclusão. Projeto de desafio técnico.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <body>
        <StyledComponentsRegistry>
          <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
          <Header />
          <main id="conteudo" tabIndex={-1}>{children}</main>
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
