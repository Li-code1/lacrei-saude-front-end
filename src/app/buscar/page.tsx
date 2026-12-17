import type { Metadata } from 'next';
import { getProfessionals } from '@/lib/professionals';
import { SearchProfessionals } from '@/components/SearchProfessionals';
import { Container, Title, Lead } from '@/components/Page';

export const metadata: Metadata = { title: 'Buscar atendimento — Lacrei Saúde' };

export default async function BuscarPage() {
  const professionals = await getProfessionals();
  return (
    <Container>
      <Title>Buscar atendimento</Title>
      <Lead>Filtre por nome, cidade ou especialidade. Os dados são fictícios e vêm de um mock local.</Lead>
      <div style={{ marginTop: 32 }}>
        <SearchProfessionals professionals={professionals} />
      </div>
    </Container>
  );
}
