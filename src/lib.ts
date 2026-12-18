export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;

export const TYPE_INFO = {
  document: { label: 'Document', icone: '📄' },
  image: { label: 'Image', icone: '🖼️' },
  video: { label: 'Vidéo', icone: '🎬' },
  texte: { label: 'Texte', icone: '📝' },
} as const;

export const dateFr = (d: Date) =>
  d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/** Transforme un lien YouTube ou Vimeo en adresse intégrable. */
export function embedUrl(lien: string): string | null {
  const yt = lien.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = lien.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return null;
}
