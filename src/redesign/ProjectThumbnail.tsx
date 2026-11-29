import images from './optimized-images.json';

const thumbnails: Record<string, { src: string; width: number }[]> = images.thumbnails;

export default function ProjectThumbnail({ src, featured }: { src: string; featured: boolean }) {
  const variants = thumbnails[src];
  return <img
    src={variants?.find(image => image.width >= 480)?.src || src}
    srcSet={variants?.map(image => `${image.src} ${image.width}w`).join(', ')}
    sizes={featured ? '(max-width: 640px) calc(100vw - 80px), (max-width: 1023px) 40vw, 420px' : '(max-width: 640px) 120px, 240px'}
    alt="" width="240" height="160" loading="lazy" decoding="async"
  />;
}
