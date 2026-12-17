'use client';

import styled from 'styled-components';

/** Barra de título de seção com o degradê da marca (padrão visto no Guia de Estilo). */
export const SectionTitle = styled.h2`
  margin: 0 0 ${({ theme }) => theme.space.insetLg};
  padding: ${({ theme }) => theme.space.insetXs} ${({ theme }) => theme.space.insetMd};
  background: ${({ theme }) => theme.gradient.brand};
  color: ${({ theme }) => theme.color.textOnBrand};
  font-size: ${({ theme }) => theme.font.size.lg};
  font-weight: ${({ theme }) => theme.font.weight.bold};
  border-radius: ${({ theme }) => theme.radius.sm};
`;
