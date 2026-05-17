import { BasketFab } from '../src/components/BasketFab/BasketFab'
import { DemoProviders } from '../providers/DemoProviders'
import '../../foundation/styles/index.css'

export function Example() {
  return (
    <DemoProviders>
      <BasketFab />
    </DemoProviders>
  )
}
