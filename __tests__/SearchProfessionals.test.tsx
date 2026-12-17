import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithTheme } from '@/test/utils';
import { SearchProfessionals } from '@/components/SearchProfessionals';
import { filterProfessionals, type Professional } from '@/lib/professionals';

const data: Professional[] = [
  { id: '1', name: 'Ana', specialty: 'Psicologia', modality: 'Online', city: 'São Paulo, SP', about: 'a' },
  { id: '2', name: 'Bia', specialty: 'Ginecologia', modality: 'Presencial', city: 'Recife, PE', about: 'b' },
];

describe('SearchProfessionals', () => {
  it('filtra por texto, mostra estado vazio e limpa filtros', async () => {
    renderWithTheme(<SearchProfessionals professionals={data} />);
    expect(screen.getByText('2 profissionais encontradas(os)')).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText(/Nome, cidade/), 'recife');
    expect(screen.getByText('1 profissional encontrada(o)')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bia' })).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText(/Nome, cidade/), 'xyz');
    expect(screen.getByText(/Nenhum resultado/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Limpar filtros' }));
    expect(screen.getByText('2 profissionais encontradas(os)')).toBeInTheDocument();
  });

  it('filtra pelo select de especialidade', async () => {
    renderWithTheme(<SearchProfessionals professionals={data} />);
    await userEvent.selectOptions(screen.getByLabelText('Especialidade'), 'Psicologia');
    expect(screen.getByText('1 profissional encontrada(o)')).toBeInTheDocument();
  });

  it('filterProfessionals combina texto e especialidade', () => {
    expect(filterProfessionals(data, { query: 'ana', specialty: 'Ginecologia' })).toHaveLength(0);
    expect(filterProfessionals(data, { query: '', specialty: '' })).toHaveLength(2);
  });
});
