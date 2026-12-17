'use client';

import { useState } from 'react';
import styled from 'styled-components';
import { Button } from './Button';

const Panel = styled.div`
  margin-top: ${({ theme }) => theme.space.insetMd};
  padding: ${({ theme }) => theme.space.insetMd};
  background: ${({ theme }) => theme.color.backgroundDefault};
  border: 1px solid ${({ theme }) => theme.color.borderDefault};
  border-radius: ${({ theme }) => theme.radius.md};
`;

/** Botão que expande/recolhe informações para pessoas profissionais. */
export function ProfessionalInfo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" aria-expanded={open} aria-controls="info-profissional" onClick={() => setOpen((v) => !v)}>
        Sou profissional de saúde
      </Button>
      <Panel id="info-profissional" hidden={!open}>
        <p>
          Pessoas profissionais de saúde podem se cadastrar para oferecer atendimento seguro e respeitoso à
          comunidade LGBTQIAPN+. Neste projeto, o cadastro é apenas ilustrativo.
        </p>
      </Panel>
    </>
  );
}
