import { screen } from '@testing-library/react';
import { renderWithTheme } from '@/test/utils';
import { SectionTitle } from '@/components/SectionTitle';

describe('SectionTitle', () => {
  it('renderiza um heading de nível 2 com o texto informado', () => {
    renderWithTheme(<SectionTitle>Nossa missão</SectionTitle>);
    expect(screen.getByRole('heading', { level: 2, name: 'Nossa missão' })).toBeInTheDocument();
  });
});
