import { CarouselGridItem } from '../src/components/CarouselGridItem/CarouselGridItem'
import { DemoProviders } from '../providers/DemoProviders'
import '../../foundation/styles/index.css'

export function Example() {
  return (
    <DemoProviders>
      <CarouselGridItem />
    </DemoProviders>
  )
}
