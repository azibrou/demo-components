import { HomeRetailBlock } from '../src/blocks/home/HomeRetailBlock/HomeRetailBlock'
import { DemoProviders } from '../providers/DemoProviders'
import '../../foundation/styles/index.css'

export function Example() {
  return (
    <DemoProviders>
      <HomeRetailBlock />
    </DemoProviders>
  )
}
