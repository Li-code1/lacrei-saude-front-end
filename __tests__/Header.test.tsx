import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithTheme } from '@/test/utils';
import { Header } from '@/components/Header';

jest.mock('next/navigation', () => ({ usePathname: () => '/buscar' }));

describe('Header', () => {
  it('exibe navegação principal com links e marca a página atual', async () => {
    renderWithTheme(<Header />);
    // mobile-first: o menu começa recolhido, então abrimos antes de consultar
    await userEvent.click(screen.getByRole('button', { name: 'Abrir menu' }));
    const nav = screen.getByRole('navigation', { name: 'Principal' });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Buscar atendimento' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Início' })).not.toHaveAttribute('aria-current');
  });

  it('botão de menu alterna aria-expanded', async () => {
    renderWithTheme(<Header />);
    const toggle = screen.getByRole('button', { name: 'Abrir menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true');
  });
});
