# demo-components — agent guide

## What this repo is

- **components** (`src/components/`): small reusable UI (FAB, tab bar, carousel tile, thumbnails).
- **blocks** (`src/blocks/`): full-width page sections composed from components (`HomeHeroBlock`, `HomeRetailBlock`, etc.).
- **foundation**: Kalep tokens + CSS. Prefer semantic tokens (`var(--color-content-primary)`) and `bolt-font-*` classes.

## Before implementing UI

1. Open [`catalog.json`](./catalog.json) and find the closest entry.
2. Read that entry's `README.md` and import `styles.css` or `foundation/styles/index.css`.
3. Never use remote Figma URLs in code — assets live under `public/figma/`.
4. Wrap router/basket-dependent UI in `DemoProviders` (see `examples/`).

## Import order (CSS)

```css
@import './foundation/styles/index.css';
```

## Component index

- [`AddressSelector`](./src/components/AddressSelector/README.md) — Address row with location pin and avatar ring.
- [`BasketFab`](./src/components/BasketFab/README.md) — Green basket FAB with badge pop animation.
- [`ButtonPrimary`](./src/components/ButtonPrimary/README.md) — Primary CTA button (Tailwind-only).
- [`CarouselGridItem`](./src/components/CarouselGridItem/README.md) — Product grid tile with quick-add pill.
- [`CarouselItem`](./src/components/CarouselItem/README.md) — Item carousel section with header and horizontal track.
- [`EaterHomeHero`](./src/components/EaterHomeHero/README.md) — Alternate eater home hero layout.
- [`Favorite`](./src/components/Favorite/README.md) — Thumbnail favorite heart overlay.
- [`FloatingTabBar`](./src/components/FloatingTabBar/README.md) — Floating bottom tab bar with compact animation.
- [`HomeAllRestaurantsBlock`](./src/blocks/home/HomeAllRestaurantsBlock/README.md) — Home all restaurants vertical list.
- [`HomeHeroBlock`](./src/blocks/home/HomeHeroBlock/README.md) — Home hero with address and Bolt Plus promo.
- [`HomeHorizontalScroll`](./src/components/HomeHorizontalScroll/README.md) — Horizontal scroll shell with gutter padding.
- [`HomeMostPopularBlock`](./src/blocks/home/HomeMostPopularBlock/README.md) — Home most popular restaurants row.
- [`HomeOrderAgainBlock`](./src/blocks/home/HomeOrderAgainBlock/README.md) — Home order-again row.
- [`HomeRetailBlock`](./src/blocks/home/HomeRetailBlock/README.md) — Retail snippet provider + product carousel.
- [`HomeSaveMeBlock`](./src/blocks/home/HomeSaveMeBlock/README.md) — Home save me restaurants row.
- [`HomeScaledCarousel`](./src/components/HomeScaledCarousel/README.md) — Scaled carousel shell for shortcuts or product strips.
- [`HomeScaledRow`](./src/components/HomeScaledRow/README.md) — Scaled horizontal row (shortcuts, order again).
- [`HomeSearchBlock`](./src/blocks/home/HomeSearchBlock/README.md) — Home search section wrapper.
- [`HomeShortcutsBlock`](./src/blocks/home/HomeShortcutsBlock/README.md) — Home shortcuts row.
- [`ListItem`](./src/components/ListItem/README.md) — Shopping list row with quick-add.
- [`NavBar`](./src/components/NavBar/README.md) — Shopping list navigation bar.
- [`QuickAddExpandPill`](./src/components/QuickAddExpandPill/README.md) — Expandable plus/minus quantity pill.
- [`Rating`](./src/components/Rating/README.md) — Thumbnail rating badge.
- [`SearchField`](./src/components/SearchField/README.md) — Home search input with filter chip.
- [`ShortcutItem`](./src/components/ShortcutItem/README.md) — Home shortcut tile (scaled ring + icon).
- [`StoreCardDividerBlock`](./src/blocks/stores/StoreCardDividerBlock/README.md) — Decorative card divider.
- [`StoreCategoriesBlock`](./src/blocks/stores/StoreCategoriesBlock/README.md) — Store categories grid.
- [`StoreMiniBannersBlock`](./src/blocks/stores/StoreMiniBannersBlock/README.md) — Store mini promo banner carousel.
- [`StoreMoreToExploreBlock`](./src/blocks/stores/StoreMoreToExploreBlock/README.md) — More to explore category tiles.
- [`StoreProductCarouselBlock`](./src/blocks/stores/StoreProductCarouselBlock/README.md) — Store product carousel by title.
- [`StorePromoBannerBlock`](./src/blocks/stores/StorePromoBannerBlock/README.md) — Full-width store promo banner.
- [`StoreProviderHeaderBlock`](./src/blocks/stores/StoreProviderHeaderBlock/README.md) — Store provider hero header.
- [`StoreQuickNavBlock`](./src/blocks/stores/StoreQuickNavBlock/README.md) — Store quick nav (search, categories, my list).
- [`TabAction`](./src/components/TabAction/README.md) — Circular floating tab action (search).
- [`ThumbnailL`](./src/components/ThumbnailL/README.md) — Large restaurant list card.
- [`ThumbnailLListBlock`](./src/blocks/blocks/ThumbnailLListBlock/README.md) — Section block: vertical Thumbnail L list.
- [`ThumbnailM`](./src/components/ThumbnailM/README.md) — Medium restaurant carousel card.
- [`ThumbnailMCarousel`](./src/components/ThumbnailMCarousel/README.md) — Thumbnail M horizontal carousel track.
- [`ThumbnailMRowBlock`](./src/blocks/blocks/ThumbnailMRowBlock/README.md) — Section block: headline + Thumbnail M carousel.
- [`ThumbnailXs`](./src/components/ThumbnailXs/README.md) — Extra-small order-again thumbnail.

## Token rules

- Canonical tokens: `foundation/tokens/colors-and-type.css` — **do not edit**.
- Project extensions: `foundation/tokens/kalep-extensions.css`.
- Tailwind theme: `foundation/tokens/kalep-tailwind-theme.css`.
