'use client';

import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { filterProfessionals, type Professional } from '@/lib/professionals';
import { ProfessionalCard } from './ProfessionalCard';
import { Button } from './Button';
import { TextField } from './TextField';
import { SectionTitle } from './SectionTitle';

const Form = styled.form`
  display: grid; gap: ${({ theme }) => theme.space.insetMd};
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) { grid-template-columns: 2fr 1fr auto; align-items: end; }
`;
const Field = styled.div`display: flex; flex-direction: column; gap: 4px;`;
const Label = styled.label`font-weight: ${({ theme }) => theme.font.weight.bold};`;
const controlStyles = `
  min-height: 48px; padding: 0 12px; font: inherit; border-radius: 8px; width: 100%;
`;
const Select = styled.select`
  ${controlStyles}
  border: 2px solid ${({ theme }) => theme.color.borderStrong};
  background: ${({ theme }) => theme.color.backgroundDefault};
`;
const Count = styled.p`margin: ${({ theme }) => theme.space.insetLg} 0 ${({ theme }) => theme.space.insetMd}; font-weight: ${({ theme }) => theme.font.weight.semibold};`;
const Grid = styled.ul`
  list-style: none; margin: 0; padding: 0; display: grid; gap: ${({ theme }) => theme.space.insetLg};
  grid-template-columns: 1fr;
  @media (min-width: ${({ theme }) => theme.breakpoint.tablet}) { grid-template-columns: repeat(2, 1fr); }
  @media (min-width: ${({ theme }) => theme.breakpoint.desktop}) { grid-template-columns: repeat(3, 1fr); }
`;
const Empty = styled.p`
  padding: ${({ theme }) => theme.space.insetLg};
  background: ${({ theme }) => theme.color.backgroundSoft};
  border: 1px dashed ${({ theme }) => theme.color.borderStrong};
  border-radius: ${({ theme }) => theme.radius.md};
`;

export function SearchProfessionals({ professionals }: { professionals: Professional[] }) {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('');

  const specialties = useMemo(() => Array.from(new Set(professionals.map((p) => p.specialty))).sort(), [professionals]);
  const results = useMemo(() => filterProfessionals(professionals, { query, specialty }), [professionals, query, specialty]);

  const clear = () => { setQuery(''); setSpecialty(''); };

  return (
    <section aria-labelledby="busca-titulo">
      <SectionTitle id="busca-titulo">Filtros de busca</SectionTitle>
      <Form role="search" onSubmit={(e) => e.preventDefault()}>
        <TextField
          id="busca-texto"
          type="search"
          label="Nome, cidade ou especialidade"
          hint="Exemplo: Recife, psicologia ou Helena"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Field>
          <Label htmlFor="busca-especialidade">Especialidade</Label>
          <Select id="busca-especialidade" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
            <option value="">Todas</option>
            {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        </Field>
        <Button variant="secondary" onClick={clear}>Limpar filtros</Button>
      </Form>

      <Count role="status" aria-live="polite">
        {results.length === 1 ? '1 profissional encontrada(o)' : `${results.length} profissionais encontradas(os)`}
      </Count>

      {results.length === 0 ? (
        <Empty>Nenhum resultado com esses filtros. Tente outro termo ou use “Limpar filtros”.</Empty>
      ) : (
        <Grid>
          {results.map((p) => (
            <li key={p.id}><ProfessionalCard professional={p} /></li>
          ))}
        </Grid>
      )}
    </section>
  );
}
