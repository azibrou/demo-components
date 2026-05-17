import { allRestaurants } from '../../../lib/boltFoodTallinnHomeContent'
import { ThumbnailLListBlock } from '../../../blocks/blocks/ThumbnailLListBlock/ThumbnailLListBlock'

/** Home “All restaurants” vertical list block. */
export function HomeAllRestaurantsBlock() {
  return <ThumbnailLListBlock title="All restaurants" items={allRestaurants} />
}
