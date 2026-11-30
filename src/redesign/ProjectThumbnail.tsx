import images from './optimized-images.json';

const thumbnails: Record<string, { src: string; width: number }[]> = images.thumbnails;

export default function ProjectThumbnail({ src }: { src: string }) {
  const variants = thumbnails[src];
  return <img
    src={variants?.find(image => image.width >= 240)?.src || src}
    srcSet={variants?.map(image => `${image.src} ${image.width}w`).join(', ')}
    sizes="(max-width: 640px) 80px, (max-width: 900px) 112px, 156px"
    alt="" width="240" height="160" loading="lazy" decoding="async"
  />;
}
