interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <input
      type="search"
      placeholder="Rechercher un végétal..."
      aria-label="Rechercher un végétal"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
