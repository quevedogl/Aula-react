import { MemberCard } from "../molecules/MemberCard";

export function MembersGrid() {
  const members = [
    {
      name: "Ana Silva",
      role: "Full-stack Developer",
      description: "Especialista em React e Node.js.",
      gradient: "bg-gradient-to-tr from-blue-500 to-purple-500",
    },
    {
      name: "Bruno Costa",
      role: "UI/UX Designer",
      description: "Focado em acessibilidade.",
      gradient: "bg-gradient-to-tr from-green-500 to-teal-500",
    },
    {
      name: "Carla Dias",
      role: "DevOps Engineer",
      description: "Mestre em Kubernetes.",
      gradient: "bg-gradient-to-tr from-orange-500 to-red-500",
    },
  ];

  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {members.map((member) => (
        <MemberCard key={member.name} {...member} />
      ))}
    </main>
  );
}