import { useState } from 'react';
import { PlantList } from '../components/plants/PlantList';
import plantsJson from '../data/plants.json';
import type { Plant } from '../types';
import { SearchInput } from '../components/SearchInput';

const plants = plantsJson as Plant[];

export function CatalogPage() {
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();
  const visible = plants.filter((plant) => plant.name.toLowerCase().includes(query));

  return (
    <main>
      <h1>Catalogue</h1>
      <SearchInput value={search} onChange={setSearch} />
      <p>
        {visible.length} {visible.length > 1 ? 'végétaux' : 'végétal'} / {plants.length}
      </p>
      <PlantList plants={visible} />
    </main>
  );
}
