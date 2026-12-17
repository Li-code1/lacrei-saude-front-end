'use client';

import styled from 'styled-components';
import { Logo } from './Logo';

const links = [
  { href: 'https://lacreisaude.com.br', label: 'Lacrei Saúde' },
  { href: 'https://lacreisaude.com.br', label: 'Pessoas profissionais' },
  { href: 'https://lacreisaude.com.br', label: 'Política de privacidade' },
  { href: 'https://lacreisaude.com.br', label: 'Termos de uso' },
];

const Wrap = styled.footer`
  margin-top: ${({ theme }) => theme.space.insetXxl};
  background: ${({ theme }) => theme.color.backgroundFooter};
  border-top: 1px solid ${({ theme }) => theme.color.borderDefault};
`;
const Inner = styled.div`
  max-width: ${({ theme }) => theme.container};
  margin: 0 auto;
  padding: ${({ theme }) => theme.space.insetXl} ${({ theme }) => theme.space.insetMd};
  display: grid;
  gap: ${({ theme }) => theme.space.insetLg};
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) {
    grid-template-columns: auto 1fr;
    align-items: center;
  }
`;
const Brand = styled.div`
  display: flex; align-items: center; gap: ${({ theme }) => theme.space.insetXs};
  font-weight: ${({ theme }) => theme.font.weight.extrabold};
`;
const List = styled.ul`
  list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.insetXs} ${({ theme }) => theme.space.insetMd};
`;
const FooterLink = styled.a`
  display: inline-flex; align-items: center; min-height: ${({ theme }) => theme.touchTarget};
  color: ${({ theme }) => theme.color.textDefault};
`;
const Note = styled.p`
  grid-column: 1 / -1;
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.color.textMuted};
`;

export function Footer() {
  return (
    <Wrap>
      <Inner>
        <Brand><Logo size={36} /> Lacrei Saúde</Brand>
        <nav aria-label="Rodapé">
          <List>
            {links.map((l) => (
              <li key={l.label}>
                <FooterLink href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </FooterLink>
              </li>
            ))}
          </List>
        </nav>
        <Note>Projeto de desafio técnico, sem vínculo oficial. Os profissionais exibidos são fictícios.</Note>
      </Inner>
    </Wrap>
  );
}
