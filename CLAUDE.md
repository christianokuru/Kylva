# Kylva: project rules

## Images
- Always use `<NuxtImg>` (or `useImage()` for `<source>` tags). Never a plain `<img>`.
- Always set `sizes`, listing every breakpoint explicitly, e.g. `sizes="xs:100vw sm:100vw md:50vw lg:50vw xl:600px"`.
  A bare value such as `sizes="100vw"` gives a broken srcset in @nuxt/image 2.0 (it adds 1w/2w entries).
- Every width must come from `image.screens` in `nuxt.config.ts`: on Vercel the image optimizer only resizes to those widths.
- Keep `width` and `height` on every image (stops layout shift).
