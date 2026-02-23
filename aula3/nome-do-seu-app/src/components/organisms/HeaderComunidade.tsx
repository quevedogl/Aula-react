import { SearchBar } from "../molecules/SearchBar";

export function HeaderComunidade() {
  return (
    <header className="flex justify-between items-center mb-10">
      <h1 className="text-3xl font-bold">Membros do Grupo</h1>
      <SearchBar />
    </header>
  );
}