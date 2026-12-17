'use client';

import { useId, useState } from 'react';
import styled from 'styled-components';
import type { Professional } from '@/lib/professionals';
import { Button } from './Button';

const Card = styled.article`
  background: ${({ theme }) => theme.color.backgroundDefault};
  border: 1px solid ${({ theme }) => theme.color.borderDefault};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.space.insetLg};
  box-shadow: ${({ theme }) => theme.shadow.small};
  display: flex; flex-direction: column; gap: ${({ theme }) => theme.space.insetSm};
`;
const Meta = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  font-size: ${({ theme }) => theme.font.size.sm};
`;
const Badge = styled.span`
  align-self: flex-start;
  padding: 2px ${({ theme }) => theme.space.insetSm};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.color.backgroundSoft};
  border: 1px solid ${({ theme }) => theme.color.borderDefault};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.semibold};
`;
const Notice = styled.p`
  background: ${({ theme }) => theme.color.feedbackInfoBackground};
  color: ${({ theme }) => theme.color.feedbackInfoText};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: ${({ theme }) => theme.space.insetSm};
`;

export function ProfessionalCard({ professional }: { professional: Professional }) {
  const [open, setOpen] = useState(false);
  const [requested, setRequested] = useState(false);
  const panelId = useId();

  return (
    <Card aria-label={professional.name}>
      <h3>{professional.name}</h3>
      <Badge>{professional.specialty}</Badge>
      <Meta>{professional.modality} · {professional.city}</Meta>
      <Button variant="secondary" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
        {open ? 'Ocultar detalhes' : 'Ver detalhes'}
      </Button>
      <div id={panelId} hidden={!open}>
        <p>{professional.about}</p>
      </div>
      <Button onClick={() => setRequested(true)} disabled={requested}>
        {requested ? 'Interesse registrado' : 'Tenho interesse'}
      </Button>
      <div role="status">
        {requested && <Notice>Registramos seu interesse em atendimento com {professional.name}. Este é um exemplo sem envio real.</Notice>}
      </div>
    </Card>
  );
}
