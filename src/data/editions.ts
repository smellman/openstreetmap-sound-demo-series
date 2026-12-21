export type EditionId = 'maplibre' | 'navara' | 'slint'

/** What the editions have in common in every language. */
export const editions: { id: EditionId; name: string; repo: string; action: string }[] = [
  {
    id: 'maplibre',
    name: 'MapLibre GL JS',
    repo: 'https://github.com/smellman/osm-sound-demo',
    action: 'https://smellman.github.io/osm-sound-demo/',
  },
  {
    id: 'navara',
    name: 'MapLibre Navara',
    repo: 'https://github.com/smellman/osm-sound-demo-navara',
    action: 'https://smellman.github.io/osm-sound-demo-navara/',
  },
  {
    id: 'slint',
    name: 'mln-rs + Slint',
    repo: 'https://github.com/smellman/osm-sound-demo-slint',
    action: 'https://github.com/smellman/osm-sound-demo-slint/releases/latest',
  },
]

/** The demos' own fly-to destinations. */
export const cities = [
  { id: 'tokyo', lat: 35.680655, lng: 139.767165 },
  { id: 'osaka', lat: 34.7034131, lng: 135.4975879 },
  { id: 'sapporo', lat: 43.06868, lng: 141.35079 },
  { id: 'hiroshima', lat: 34.394377, lng: 132.455486 },
  { id: 'fukuoka', lat: 33.5898988, lng: 130.4017509 },
  { id: 'sendai', lat: 38.260128, lng: 140.883518 },
  { id: 'kyoto', lat: 34.985034, lng: 135.759535 },
  { id: 'shimane', lat: 35.463968, lng: 133.064008 },
  { id: 'firenze', lat: 43.777424, lng: 11.248662 },
  { id: 'prishtina', lat: 42.663895, lng: 21.163569 },
  { id: 'nairobi', lat: -1.279803, lng: 36.816647 },
  { id: 'manila', lat: 14.656875, lng: 121.067019 },
] as const

export type CityId = (typeof cities)[number]['id']
