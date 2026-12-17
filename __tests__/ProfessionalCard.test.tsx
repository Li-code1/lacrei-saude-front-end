import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithTheme } from '@/test/utils';
import { ProfessionalCard } from '@/components/ProfessionalCard';

const pro = { id: '1', name: 'Ana', specialty: 'Psicologia', modality: 'Online' as const, city: 'SP', about: 'Texto sobre Ana' };

describe('ProfessionalCard', () => {
  it('expande e recolhe os detalhes com aria-expanded', async () => {
    renderWithTheme(<ProfessionalCard professional={pro} />);
    const btn = screen.getByRole('button', { name: 'Ver detalhes' });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Texto sobre Ana')).not.toBeVisible();
    await userEvent.click(btn);
    expect(screen.getByRole('button', { name: 'Ocultar detalhes' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Texto sobre Ana')).toBeVisible();
  });

  it('registra interesse e anuncia o resultado', async () => {
    renderWithTheme(<ProfessionalCard professional={pro} />);
    await userEvent.click(screen.getByRole('button', { name: 'Tenho interesse' }));
    expect(screen.getByRole('button', { name: 'Interesse registrado' })).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('Registramos seu interesse');
  });
});
