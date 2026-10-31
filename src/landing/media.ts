const UNSPLASH = 'https://images.unsplash.com/'
const WIDTHS = [640, 960, 1280, 1600, 2200, 2800]

export const unsplash = (id: string, width: number) =>
  `${UNSPLASH}${id}?auto=format&fit=max&w=${width}&q=80`

export type Photo = {
  src: string
  srcSet?: string
  alt: string
  credit: string
}

const photo = (id: string, alt: string, credit: string): Photo => ({
  src: unsplash(id, 1600),
  srcSet: WIDTHS.map((w) => `${unsplash(id, w)} ${w}w`).join(', '),
  alt,
  credit,
})

/** Editorial photography, picked for the cool white and ultramarine palette. */
export const PHOTOS = {
  dune: photo(
    'photo-1642617916560-77159bba9f2f',
    'A white gypsum sand dune curving under a pale blue sky',
    'David Whipple',
  ),
  arches: photo(
    'photo-1524230572899-a752b3835840',
    'A white corridor of repeating arches receding into the distance',
    'Robin Schreiner',
  ),
  hardware: photo(
    'photo-1759836096334-e65e1706bb59',
    'Inside a white computer build with its cooling and graphics hardware',
    'Đào Hiếu',
  ),
  ribs: photo(
    'photo-1567201864585-6baec9110dac',
    'Curved white structural ribs casting soft shadows',
    'Ryan Shumway',
  ),
  glass: photo(
    'photo-1779082550299-4fc2eb5fee89',
    'Abstract ultramarine glass forms catching the light',
    'Puscas Adryan',
  ),
}

export type Screen = Photo & { caption: string }

/**
 * Stand-in images for EpochsLab product screenshots.
 * To swap in a real screenshot, put the file in /public/screens and set
 * `src` to its path (for example '/screens/workspace.png'), then remove `srcSet`.
 */
export const SCREENS: Record<'workspace' | 'review', Screen> = {
  workspace: {
    ...photo('photo-1639413665566-2f75adf7b7ca', 'A monitor on a bright white desk beside a small plant', 'Teddy GR'),
    caption: 'The live notebook workspace',
  },
  review: {
    ...photo('photo-1563013989-fee121aacb71', 'Hands typing on a laptop keyboard in soft daylight', 'rupixen'),
    caption: 'Approvals and feedback in chat',
  },
}

export const PHOTO_CREDITS = [
  ...Object.values(PHOTOS).map((p) => p.credit),
  ...Object.values(SCREENS).map((p) => p.credit),
]
