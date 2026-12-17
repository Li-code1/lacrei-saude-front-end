import { screen } from '@testing-library/react';
import { renderWithTheme } from '@/test/utils';
import { Footer } from '@/components/Footer';

describe('Footer', () => {
  it('renderiza landmark contentinfo e links externos seguros', () => {
    renderWithTheme(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Termos de uso/ });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });
});
