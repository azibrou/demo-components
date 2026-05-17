import { FloatingTabBar } from '../src/components/FloatingTabBar/FloatingTabBar'
import { DemoProviders } from '../providers/DemoProviders'
import '../../foundation/styles/index.css'

export function Example() {
  return (
    <DemoProviders>
      <FloatingTabBar />
    </DemoProviders>
  )
}
