import { ImageLoaderProps } from 'next/image';

const DEFAULT_EXT = 'jpg';
const DEFAULT_QLT = 90;

export const imageLoader = ({ src, width, quality }: ImageLoaderProps) => {
  const baseURL = [
    process.env.NEXT_PUBLIC_CDN_URL,
    `w:${width}`,
    `q:${quality || DEFAULT_QLT}`,
    'plain',
    src,
  ].join('/');

  return `${baseURL}@${DEFAULT_EXT}`;
};
