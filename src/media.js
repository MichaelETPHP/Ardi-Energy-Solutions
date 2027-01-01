// Optional client files. Drop a file with the given name in the folder and it
// appears on the site; until then the page shows a text version or nothing.
const first = (files) => Object.values(files)[0]

// src/assets/ev-corner/logo.png (or svg, webp, jpg)
export const evLogo = first(
  import.meta.glob('./assets/ev-corner/logo.{png,svg,webp,jpg,jpeg}', {
    eager: true,
    import: 'default',
  })
)
// src/assets/ev-corner/posts/*.jpg
export const evPosts = Object.values(
  import.meta.glob('./assets/ev-corner/posts/*.{png,webp,jpg,jpeg}', {
    eager: true,
    import: 'default',
  })
)
// src/assets/panel-boards/*.jpg
export const panelPhotos = Object.values(
  import.meta.glob('./assets/panel-boards/*.{png,webp,jpg,jpeg}', {
    eager: true,
    import: 'default',
  })
)
// src/assets/video/power-factor.mp4
export const pfcVideo = first(
  import.meta.glob('./assets/video/power-factor.{mp4,webm}', {
    eager: true,
    import: 'default',
  })
)

const byName = (files) =>
  Object.fromEntries(
    Object.entries(files).map(([file, url]) => [
      file.split('/').pop().split('.')[0],
      url,
    ])
  )

// src/assets/teams/abdu.jpg, endalk.jpg
export const teamPhotos = byName(
  import.meta.glob('./assets/teams/{fiseha,abdu,endalk}.{webp,png,jpg,jpeg}', {
    eager: true,
    import: 'default',
  })
)
// src/assets/clients/yiha.png, getu.png
export const clientLogos = byName(
  import.meta.glob('./assets/clients/*.{webp,png,jpg,jpeg,svg}', {
    eager: true,
    import: 'default',
  })
)
export const letterThumbs = byName(
  import.meta.glob('./assets/letters/*.webp', {
    eager: true,
    import: 'default',
  })
)
