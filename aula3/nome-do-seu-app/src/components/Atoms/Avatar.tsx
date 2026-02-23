interface AvatarProps {
  gradient: string;
}

export function Avatar({ gradient }: AvatarProps) {
  return (
    <div className={`w-12 h-12 rounded-full ${gradient}`} />
  );
}