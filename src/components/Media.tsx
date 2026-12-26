import Image from 'next/image'
import { cn } from '@/lib/cn'
import type { Photo } from '@/types/content'

type Props = { photo: Photo; sizes: string; className?: string; preload?: boolean }

export const Media = ({ photo, sizes, className, preload }: Props) => (
  <Image
    src={photo.src}
    alt={photo.alt}
    width={photo.width}
    height={photo.height}
    sizes={sizes}
    preload={preload}
    className={cn('h-auto w-full', className)}
    style={{ objectPosition: photo.focus }}
  />
)
