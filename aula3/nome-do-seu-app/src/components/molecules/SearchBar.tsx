import { useState } from "react";
import { Input } from "../Atoms/Input";
import { Button } from "../Atoms/Button";

export function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <div className="flex gap-2">
      <Input
        placeholder="Buscar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6">
        Buscar
      </Button>
    </div>
  );
}