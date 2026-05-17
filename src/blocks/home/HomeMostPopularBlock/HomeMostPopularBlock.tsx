import { mostPopular } from '../../../lib/boltFoodTallinnHomeContent'
import { ThumbnailMRowBlock } from '../../../blocks/blocks/ThumbnailMRowBlock/ThumbnailMRowBlock'

/** Home “Most popular” restaurant row block. */
export function HomeMostPopularBlock() {
  return <ThumbnailMRowBlock title="Most popular" ariaLabel="Most popular" items={mostPopular} />
}
