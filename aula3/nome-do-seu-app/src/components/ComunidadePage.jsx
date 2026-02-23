import { HeaderComunidade } from "./organisms/HeaderComunidade";
import { MembersGrid } from "./organisms/MembersGrid";

export default function ComunidadePage() {
  return (
    <div className="min-h-screen bg-gray-900 p-8 text-white">
      <HeaderComunidade />
      <MembersGrid />

      <footer className="mt-12 text-center text-gray-500 text-xs">
        <p>© 2026 - Engenharia de Software - Full-Stack Class</p>
      </footer>
    </div>
  );
}