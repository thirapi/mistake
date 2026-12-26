import type { Block } from '@/types/content'
import { Campaign } from './Campaign'
import { CloseUp } from './CloseUp'
import { NewsList } from './NewsList'
import { ProductGrid } from './ProductGrid'

export function RenderBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => {
    switch (block.blockType) {
      case 'campaign': return <Campaign key={i} {...block} />
      case 'productGrid': return <ProductGrid key={i} {...block} />
      case 'closeUp': return <CloseUp key={i} {...block} />
      case 'newsList': return <NewsList key={i} {...block} />
    }
  })
}
