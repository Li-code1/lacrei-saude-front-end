'use client';

import Link from 'next/link';
import styled, { css } from 'styled-components';

type Variant = 'primary' | 'secondary' | 'danger';

const base = css<{ $variant: Variant }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space.insetXs};
  min-height: ${({ theme }) => theme.touchTarget};
  min-width: ${({ theme }) => theme.touchTarget};
  padding: 0 ${({ theme }) => theme.space.insetLg};
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 2px solid ${({ theme }) => theme.color.brandPrimary};
  font: inherit;
  font-weight: ${({ theme }) => theme.font.weight.bold};
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, transform 0.1s;

  ${({ $variant, theme }) =>
    $variant === 'primary'
      ? css`
          background: ${theme.color.brandPrimary};
          color: ${theme.color.textOnBrand};
          &:hover { background: ${theme.color.brandPrimaryHover}; border-color: ${theme.color.brandPrimaryHover}; }
          &:active { background: ${theme.color.brandPrimaryPressed}; border-color: ${theme.color.brandPrimaryPressed}; transform: translateY(1px); }
        `
      : $variant === 'danger'
      ? css`
          background: ${theme.color.dangerBackground};
          border-color: ${theme.color.dangerBackground};
          color: ${theme.color.textOnBrand};
          &:hover { background: ${theme.color.dangerHover}; border-color: ${theme.color.dangerHover}; }
          &:active { background: ${theme.color.dangerPressed}; border-color: ${theme.color.dangerPressed}; transform: translateY(1px); }
        `
      : css`
          background: transparent;
          color: ${theme.color.textLink};
          border-color: ${theme.color.brandPrimary};
          &:hover { background: ${theme.color.backgroundSoft}; }
          &:active { background: ${theme.color.borderDefault}; transform: translateY(1px); }
        `}

  &:disabled, &[aria-disabled='true'] {
    background: ${({ theme }) => theme.color.disabledBackground};
    border-color: ${({ theme }) => theme.color.disabledBackground};
    color: ${({ theme }) => theme.color.disabledText};
    cursor: not-allowed;
    transform: none;
  }
`;

const StyledButton = styled.button<{ $variant: Variant }>`${base}`;
const StyledLink = styled(Link)<{ $variant: Variant }>`${base}`;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export function Button({ variant = 'primary', type = 'button', ...props }: ButtonProps) {
  return <StyledButton $variant={variant} type={type} {...props} />;
}

type ButtonLinkProps = React.ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = 'primary', ...props }: ButtonLinkProps) {
  return <StyledLink $variant={variant} {...props} />;
}
