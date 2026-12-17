import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithTheme } from '@/test/utils';
import { TextField } from '@/components/TextField';

describe('TextField', () => {
  it('associa label e dica, e aceita digitação', async () => {
    renderWithTheme(<TextField label="E-mail" hint="Use seu e-mail" />);
    const input = screen.getByLabelText('E-mail');
    expect(input).toHaveAccessibleDescription('Use seu e-mail');
    await userEvent.type(input, 'a@b.c');
    expect(input).toHaveValue('a@b.c');
  });

  it('estado de erro marca aria-invalid e anuncia a mensagem', () => {
    renderWithTheme(<TextField label="E-mail" hint="Formato inválido" status="error" />);
    expect(screen.getByLabelText('E-mail')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Formato inválido');
  });

  it('estado desabilitado impede edição', () => {
    renderWithTheme(<TextField label="Cidade" disabled />);
    expect(screen.getByLabelText('Cidade')).toBeDisabled();
  });
});
