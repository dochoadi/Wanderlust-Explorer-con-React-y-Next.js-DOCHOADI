interface FavoriteButtonProps {
  title: string;
  isFavorite: boolean;
  onToggle: () => void;
}

// Corazón en la esquina de una foto. La foto debe estar en un contenedor "relative".
export function FavoriteButton({
  title,
  isFavorite,
  onToggle,
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={`Guardar ${title} en favoritos`}
      onClick={onToggle}
      className="absolute top-2 right-2 flex size-11 scroll-mt-48 cursor-pointer items-center justify-center rounded-full bg-surface text-accent shadow-badge"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-6"
        fill={isFavorite ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path d="M12 20.5 4.2 12.8a5 5 0 0 1 7.1-7.1l.7.7.7-.7a5 5 0 0 1 7.1 7.1Z" />
      </svg>
    </button>
  );
}
