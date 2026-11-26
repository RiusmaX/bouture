import type { Plant } from '../../types';
import { PlantCard } from './PlantCard';

interface PlantListProps {
  plants: Plant[];
}

export function PlantList({ plants }: PlantListProps) {
  if (plants.length === 0) {
    return <p>Aucun végétal ne correspond à la recherche</p>;
  }

  return (
    <div className="plant-grid">
      {plants.map((plant) => (
        <PlantCard key={plant.id} plant={plant} />
      ))}
    </div>
  );
}
