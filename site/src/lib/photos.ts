import type { ImageMetadata } from 'astro';

const mods = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

const byName: Record<string, ImageMetadata> = {};
for (const [path, mod] of Object.entries(mods)) byName[path.split('/').pop()!] = mod.default;

export function photo(name: string): ImageMetadata {
  const img = byName[name];
  if (!img) throw new Error(`Photo not found: ${name}`);
  return img;
}
