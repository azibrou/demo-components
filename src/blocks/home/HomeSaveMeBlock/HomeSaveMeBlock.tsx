import { saveMe } from '../../../lib/boltFoodTallinnHomeContent'
import { ThumbnailMRowBlock } from '../../../blocks/blocks/ThumbnailMRowBlock/ThumbnailMRowBlock'

/** Home “Save me” restaurant row block. */
export function HomeSaveMeBlock() {
  return <ThumbnailMRowBlock title="Save me" ariaLabel="Save me" items={saveMe} />
}
