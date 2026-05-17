import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../foundation/styles/index.css'
import { DemoProviders } from '../src/providers/DemoProviders'
import { HomeHeroBlock } from '../src/blocks/home/HomeHeroBlock/HomeHeroBlock'
import { CarouselGridItem } from '../src/components/CarouselGridItem/CarouselGridItem'

function Preview() {
  return (
    <DemoProviders>
      <div className="home-page bolt-font-base bg-[var(--color-layer-floor-0)] text-[var(--color-content-primary)]">
        <HomeHeroBlock
          line1="Tallinn"
          line2="Estonia"
          avatarInitial="A"
          onAddressClick={() => {}}
          onAvatarClick={() => {}}
        />
        <div className="carousel-grid-scrollport p-6">
          <div className="flex gap-3">
            <CarouselGridItem title="Preview" price="€0.00" imageSrc="/bolt/placeholder.png" />
          </div>
        </div>
      </div>
    </DemoProviders>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
)
