const UNSPLASH = 'https://images.unsplash.com/'
const WIDTHS = [640, 960, 1280, 1600, 2200, 2800]

export const unsplash = (id: string, width: number) =>
  `${UNSPLASH}${id}?auto=format&fit=max&w=${width}&q=78`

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

/** Editorial photography used for atmosphere. */
export const PHOTOS = {
  dune: photo(
    'photo-1688261433834-8ae224ef3416',
    'Aerial view of a wind-rippled sand dune whose edge curves down to a single low point',
    'Dan Meyers',
  ),
  ridge: photo(
    'photo-1623038318872-d11e84a7e421',
    'A smooth dune ridge casting a long shadow across rippled sand',
    'Jeremy Bishop',
  ),
  gpu: photo(
    'photo-1727176763565-1d983341bb95',
    'Black and white close-up of a graphics card and its cooling fan',
    'Đào Hiếu',
  ),
  grid: photo(
    'photo-1758229296930-d2e187a0014d',
    'A white wall with a regular grid of round recesses',
    'Sebastian Schuster',
  ),
}

export type Screen = Photo & { caption: string }

/**
 * Stand-in images for EpochsLab product screenshots.
 * To swap in a real screenshot, put the file in /public/screens and set
 * `src` to its path (for example '/screens/workspace.png'), then remove `srcSet`.
 * Frames are 16:10 and anchor the image to its top edge.
 */
export const SCREENS: Record<'workspace' | 'review', Screen> = {
  workspace: {
    ...photo(
      'photo-1499673610122-01c7122c5dcb',
      'Laptop on a bright desk with code open in an editor',
      'Goran Ivos',
    ),
    caption: 'The live notebook workspace',
  },
  review: {
    ...photo(
      'photo-1563013989-fee121aacb71',
      'Hands typing on a laptop keyboard in soft daylight',
      'rupixen',
    ),
    caption: 'Approvals and feedback in chat',
  },
}

export const PHOTO_CREDITS = [
  ...Object.values(PHOTOS).map((p) => p.credit),
  ...Object.values(SCREENS).map((p) => p.credit),
]
