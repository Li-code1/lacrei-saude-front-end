import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithTheme } from '@/test/utils';
import { Button, ButtonLink } from '@/components/Button';

describe('Button e ButtonLink', () => {
  it('Button executa a ação ao clicar e não dispara quando desabilitado', async () => {
    const onClick = jest.fn();
    const { rerender } = renderWithTheme(<Button onClick={onClick}>Salvar</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(<Button onClick={onClick} disabled>Salvar</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('ButtonLink navega para o href informado', () => {
    renderWithTheme(<ButtonLink href="/buscar">Buscar atendimento</ButtonLink>);
    expect(screen.getByRole('link', { name: 'Buscar atendimento' })).toHaveAttribute('href', '/buscar');
  });
});

describe('Button variantes', () => {
  it.each(['primary', 'secondary', 'danger'] as const)('renderiza a variante %s', (variant) => {
    renderWithTheme(<Button variant={variant}>Ação</Button>);
    expect(screen.getByRole('button', { name: 'Ação' })).toBeEnabled();
  });
});
