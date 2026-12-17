'use client';

import { useId } from 'react';
import styled from 'styled-components';

type Status = 'default' | 'success' | 'error';

const Field = styled.div`display: flex; flex-direction: column; gap: 4px;`;
const Label = styled.label`font-weight: ${({ theme }) => theme.font.weight.bold};`;
const Hint = styled.p<{ $status: Status }>`
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme, $status }) =>
    $status === 'error' ? theme.color.feedbackErrorText : $status === 'success' ? theme.color.textLink : theme.color.textMuted};
`;
const Input = styled.input<{ $status: Status }>`
  min-height: ${({ theme }) => theme.touchTarget};
  padding: 0 ${({ theme }) => theme.space.insetSm};
  font: inherit;
  width: 100%;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 2px solid ${({ theme, $status }) =>
    $status === 'error' ? theme.color.feedbackErrorText : $status === 'success' ? theme.color.brandPrimary : theme.color.borderStrong};
  background: ${({ theme }) => theme.color.backgroundDefault};
  color: ${({ theme }) => theme.color.textDefault};
  &:hover:not(:disabled) { border-color: ${({ theme }) => theme.color.brandPrimaryHover}; }
  &:disabled {
    background: ${({ theme }) => theme.color.disabledBackground};
    border-color: ${({ theme }) => theme.color.disabledBackground};
    color: ${({ theme }) => theme.color.disabledText};
    cursor: not-allowed;
  }
`;

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  status?: Status;
};

/** Campo de texto com estados default, hover, focus, disabled, sucesso e erro (padrão Marsha). */
export function TextField({ label, hint, status = 'default', id, ...rest }: Props) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = `${inputId}-hint`;
  return (
    <Field>
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        id={inputId}
        $status={status}
        aria-invalid={status === 'error' || undefined}
        aria-describedby={hint ? hintId : undefined}
        {...rest}
      />
      {hint && <Hint id={hintId} $status={status} role={status === 'error' ? 'alert' : undefined}>{hint}</Hint>}
    </Field>
  );
}
