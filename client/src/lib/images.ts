import hero1 from '@/assets/bilder/hero-1.jpg?w=480;800;1200;1600&format=avif;jpg&quality=60&as=picture'
import hero2 from '@/assets/bilder/hero-2.jpg?w=480;800;1200;1600&format=avif;jpg&quality=60&as=picture'
import hero3 from '@/assets/bilder/hero-3.jpg?w=480;800;1200;1600&format=avif;jpg&quality=60&as=picture'
import hero4 from '@/assets/bilder/hero-4.jpg?w=480;800;1200;1600&format=avif;jpg&quality=60&as=picture'
import hero5 from '@/assets/bilder/hero-5.jpg?w=480;800;1200;1600&format=avif;jpg&quality=60&as=picture'
import hero6 from '@/assets/bilder/hero-6.jpg?w=480;800;1200;1600&format=avif;jpg&quality=60&as=picture'

export interface ResponsivePicture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

const pictures: Record<string, ResponsivePicture> = {
  'hero-1.jpg': hero1,
  'hero-2.jpg': hero2,
  'hero-3.jpg': hero3,
  'hero-4.jpg': hero4,
  'hero-5.jpg': hero5,
  'hero-6.jpg': hero6,
}

export const heroPicture = hero1

export function guidePicture(name: string | null | undefined): ResponsivePicture | undefined {
  return name ? pictures[name] : undefined
}
