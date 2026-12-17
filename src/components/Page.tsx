'use client';

import styled from 'styled-components';

export const Container = styled.div`
  max-width: ${({ theme }) => theme.container};
  margin: 0 auto;
  padding: ${({ theme }) => theme.space.insetXl} ${({ theme }) => theme.space.insetMd};
`;
export const Title = styled.h1`
  font-size: ${({ theme }) => theme.font.size.xl};
  font-weight: ${({ theme }) => theme.font.weight.extrabold};
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) { font-size: ${({ theme }) => theme.font.size.xxl}; }
`;
export const Lead = styled.p`
  margin-top: ${({ theme }) => theme.space.insetMd};
  max-width: 60ch;
  font-size: ${({ theme }) => theme.font.size.lg};
  color: ${({ theme }) => theme.color.textMuted};
`;
