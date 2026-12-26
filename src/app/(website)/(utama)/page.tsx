import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getHome } from '@/lib/content'

export default async function HomePage() {
  return <RenderBlocks blocks={await getHome()} />
}
