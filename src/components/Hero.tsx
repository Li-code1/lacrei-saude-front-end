'use client';

import Image from 'next/image';
import styled from 'styled-components';
import { ButtonLink } from './Button';
import { ProfessionalInfo } from './ProfessionalInfo';
import { Container, Title, Lead } from './Page';
import { SectionTitle } from './SectionTitle';

const Band = styled.section`
  border-bottom: 6px solid transparent;
  border-image: ${({ theme }) => theme.gradient.brand} 1;
  background: linear-gradient(135deg, ${({ theme }) => theme.color.backgroundSoft}, ${({ theme }) => theme.color.backgroundFooter});
`;
const Layout = styled.div`
  display: grid; gap: ${({ theme }) => theme.space.insetXl}; align-items: center;
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) { grid-template-columns: 1.2fr 1fr; }
`;
const Actions = styled.div`display: flex; flex-wrap: wrap; gap: ${({ theme }) => theme.space.insetMd}; margin-top: ${({ theme }) => theme.space.insetLg};`;
const Pillars = styled.ul`
  list-style: none; padding: 0; margin: 0; display: grid; gap: ${({ theme }) => theme.space.insetLg};
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) { grid-template-columns: repeat(3, 1fr); }
`;
const Pillar = styled.li`
  padding: ${({ theme }) => theme.space.insetLg};
  border: 1px solid ${({ theme }) => theme.color.borderDefault};
  border-radius: ${({ theme }) => theme.radius.md};
`;

export function Hero() {
  return (
    <>
      <Band aria-labelledby="titulo-inicio">
        <Container>
          <Layout>
            <div>
              <Title id="titulo-inicio">Cuidado em saúde com acolhimento e respeito</Title>
              <Lead>
                Encontre atendimento com pessoas profissionais comprometidas com a sua segurança, a sua identidade
                e o seu bem-estar.
              </Lead>
              <Actions>
                <ButtonLink href="/buscar">Buscar atendimento</ButtonLink>
                <ProfessionalInfo />
              </Actions>
            </div>
            <Image src="/acolhimento.svg" alt="Ilustração de duas mãos se encontrando com um coração ao centro" width={480} height={360} priority={false} loading="lazy" />
          </Layout>
        </Container>
      </Band>
      <Container>
        <SectionTitle>Nossa missão</SectionTitle>
        <Pillars>
          <Pillar><h3>Segurança</h3><p>Ambientes de cuidado livres de discriminação.</p></Pillar>
          <Pillar><h3>Inclusão</h3><p>Atendimento que reconhece cada corpo e cada história.</p></Pillar>
          <Pillar><h3>Acesso</h3><p>Informação clara para encontrar o cuidado certo.</p></Pillar>
        </Pillars>
      </Container>
    </>
  );
}
