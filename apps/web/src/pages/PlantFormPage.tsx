import { useNavigate, useParams } from 'react-router';
import type { PlantInput } from '@bouture/shared';
import { useCreatePlant, useDeletePlant, usePlant, useUpdatePlant } from '@/api/plants';
import { ConfirmDelete } from '@/components/ConfirmDelete';
import { PlantForm } from '@/components/PlantForm';
import { ErrorMessage, Loading } from '@/components/QueryState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

// Une seule page pour créer et modifier : /plants/new ou /plants/12/edit
export function PlantFormPage() {
  const id = Number(useParams().id); // NaN sur /plants/new
  const isEdit = !Number.isNaN(id);
  const navigate = useNavigate();

  const { data: plant, isPending, error } = usePlant(id, isEdit);
  const createPlant = useCreatePlant();
  const updatePlant = useUpdatePlant(id);
  const deletePlant = useDeletePlant();
  const title = isEdit ? `Modifier ${plant?.name ?? ''}` : 'Nouveau végétal';
  useDocumentTitle(title);

  if (isEdit && isPending) return <Loading />;
  if (isEdit && error) return <ErrorMessage error={error} />;

  const save = async (input: PlantInput) => {
    const saved = isEdit
      ? await updatePlant.mutateAsync(input)
      : await createPlant.mutateAsync(input);
    navigate(`/plants/${saved.id}`);
  };

  const remove = () =>
    deletePlant.mutate(id, { onSuccess: () => navigate('/plants', { replace: true }) });

  const mutationError = createPlant.error ?? updatePlant.error ?? deletePlant.error;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold text-primary">{title}</h1>
        {isEdit && (
          <ConfirmDelete
            title={`Supprimer ${plant?.name} ?`}
            description="Le végétal disparaît du catalogue. Cette action est définitive."
            onConfirm={remove}
          />
        )}
      </div>
      {mutationError && <ErrorMessage error={mutationError} />}
      <PlantForm
        key={plant?.id ?? 'new'}
        plant={plant}
        submitLabel={isEdit ? 'Enregistrer' : 'Créer'}
        onSubmit={save}
      />
    </div>
  );
}
