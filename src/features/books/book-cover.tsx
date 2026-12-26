import Image from "next/image";

/** Portada de Gutenberg, o una tapa tipográfica cuando no hay imagen. */
export function BookCover({
  title,
  coverUrl,
  width = 64,
  priority = false,
}: {
  title: string;
  coverUrl: string | null;
  width?: number;
  priority?: boolean;
}) {
  const height = Math.round(width * 1.45);
  if (coverUrl) {
    return (
      <Image
        src={coverUrl}
        alt={`Portada de ${title}`}
        width={width}
        height={height}
        priority={priority}
        className="shrink-0 rounded-[3px] border border-rule bg-sunk object-cover"
        style={{ width, height }}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Libro sin portada: ${title}`}
      className="flex shrink-0 items-end rounded-[3px] bg-rail p-1.5 text-white"
      style={{ width, height }}
    >
      <span
        className="font-stamp line-clamp-4 font-bold uppercase leading-[0.95] tracking-wide"
        style={{ fontSize: Math.max(10, width / 5.2) }}
      >
        {title}
      </span>
    </div>
  );
}
