import data from '@/data/professionals.json';

export type Professional = {
  id: string;
  name: string;
  specialty: string;
  modality: 'Online' | 'Presencial';
  city: string;
  about: string;
};

/** Mock de API: simula uma chamada assíncrona a um backend usando JSON local. */
export async function getProfessionals(): Promise<Professional[]> {
  return data as Professional[];
}

export function filterProfessionals(
  list: Professional[],
  { query, specialty }: { query: string; specialty: string },
): Professional[] {
  const q = query.trim().toLowerCase();
  return list.filter((p) => {
    const matchesSpecialty = !specialty || p.specialty === specialty;
    const matchesQuery =
      !q || p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q) || p.specialty.toLowerCase().includes(q);
    return matchesSpecialty && matchesQuery;
  });
}
