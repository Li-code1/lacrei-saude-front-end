'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import { Logo } from './Logo';
import { Button } from './Button';

const links = [
  { href: '/', label: 'Início' },
  { href: '/buscar', label: 'Buscar atendimento' },
];

const Bar = styled.header`
  background: ${({ theme }) => theme.color.backgroundSoft};
  border-bottom: 1px solid ${({ theme }) => theme.color.borderDefault};
`;
const Inner = styled.div`
  max-width: ${({ theme }) => theme.container};
  margin: 0 auto;
  padding: ${({ theme }) => theme.space.insetSm} ${({ theme }) => theme.space.insetMd};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.insetSm};
`;
const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.insetXs};
  min-height: ${({ theme }) => theme.touchTarget};
  color: ${({ theme }) => theme.color.textDefault};
  font-weight: ${({ theme }) => theme.font.weight.extrabold};
  text-decoration: none;
`;
const MenuToggle = styled(Button)`
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) { display: none; }
`;
const Nav = styled.nav<{ $open: boolean }>`
  display: ${({ $open }) => ($open ? 'block' : 'none')};
  width: 100%;
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) {
    display: block;
    width: auto;
  }
`;
const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.insetXs};
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) { flex-direction: row; }
`;
const NavLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: ${({ theme }) => theme.touchTarget};
  padding: 0 ${({ theme }) => theme.space.insetMd};
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.color.textDefault};
  font-weight: ${({ theme }) => theme.font.weight.semibold};
  text-decoration: none;
  &:hover { background: ${({ theme }) => theme.color.backgroundFooter}; }
  &[aria-current='page'] {
    color: ${({ theme }) => theme.color.textLink};
    box-shadow: inset 0 -3px 0 ${({ theme }) => theme.color.brandPrimary};
    border-radius: 0;
  }
`;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Bar>
      <Inner>
        <Brand href="/" aria-label="Lacrei Saúde — página inicial">
          <Logo />
          <span>Lacrei Saúde</span>
        </Brand>
        <MenuToggle
          variant="secondary"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Fechar menu' : 'Abrir menu'}
        </MenuToggle>
        <Nav id="menu-principal" aria-label="Principal" $open={open}>
          <List>
            {links.map((l) => (
              <li key={l.href}>
                <NavLink href={l.href} aria-current={pathname === l.href ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </List>
        </Nav>
      </Inner>
    </Bar>
  );
}
