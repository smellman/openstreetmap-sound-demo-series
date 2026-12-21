import type { Text } from '.'

export const en: Text = {
  language: 'English',
  description:
    'A map demo where city buildings rise and fall with the music, built three ways: MapLibre GL JS, MapLibre Navara, and mln-rs + Slint.',
  ogImage: 'og-en.jpg',
  nav: {
    label: 'On this page',
    how: 'How it works',
    compare: 'Compare',
    pause: 'Pause video',
    play: 'Play video',
  },
  intro:
    'A map demo where city buildings rise and fall with the music. The same idea, built with three different technologies. The footage below shows the same part of Tokyo, Marunouchi, moving to the same track.',
  github: 'View on GitHub',
  editions: {
    maplibre: {
      title: 'MapLibre GL JS',
      lead: 'The web version that started the series. Buildings rise and fall with the sound on a black-and-white map while the light slowly changes colour. Open it in a browser and play.',
      action: 'Open the demo',
      points: [
        {
          title: '16 heights, 16 bands',
          body: 'Buildings are split by height into 16 layers, and each layer follows one frequency band.',
        },
        {
          title: 'Wave mode',
          body: 'The beat travels outward from the centre of the view like a ripple, through 24 rings, each 80 m wide.',
        },
        {
          title: 'Reads PMTiles directly',
          body: 'The map loads only the parts it needs from a single planet.pmtiles file served by OpenStreetMap Japan.',
        },
        {
          title: 'Colourful mode',
          body: 'The palette button paints each of the 16 layers in a colour of its own. In wave mode, each of the 24 rings gets its own colour.',
        },
      ],
      alt: 'The MapLibre GL JS edition: translucent buildings rise under coloured light on a black-and-white map. Partway through, colourful mode comes on and the buildings are painted by height in red, blue, yellow, purple and more.',
    },
    navara: {
      title: 'MapLibre Navara',
      lead: 'A port to MapLibre Navara, a 3D map engine that pairs a Rust/WASM GIS core with Three.js. The city looks like a scale model at night, with real shading and glow.',
      action: 'Open the demo',
      points: [
        {
          title: 'Dances without losing its shape',
          body: 'Each building is scaled from its own real height, so you can still recognise the skyline while it moves.',
        },
        {
          title: 'Glows on the beat',
          body: 'Each building glows on the beats of its own frequency band, in that band\'s colour: the low city lights up with the bass, the towers with the highs. Ambient occlusion darkens the gaps between them.',
        },
        {
          title: 'Outlines, streets and ground light up',
          body: 'On the stronger beats, the outlines and roof lines of the buildings flash for a moment. The streets glow with the bass, and a hard bass hit sends a ring of light across the ground from the centre of the view.',
        },
        {
          title: 'Traffic on the roads',
          body: 'White and red lights, like the head and tail lights of cars seen from above, run along the main roads, keeping to the left. They cruise between beats and surge forward on the bass.',
        },
        {
          title: 'Water and trees that react to sound',
          body: 'Rivers and bays use a dedicated water material, and trees stand in the woods, such as the Imperial Palace and the shrine and temple groves. The louder the music, the rougher the waves and the harder the trees sway.',
        },
      ],
      alt: 'The MapLibre Navara edition: solid, shaded buildings on a dark map glow in different colours, their outlines lit up, while small white and red lights run along the roads.',
    },
    slint: {
      title: 'mln-rs + Slint',
      lead: 'A native app with no browser involved. mln-rs, MapLibre’s renderer in Rust, draws the map, Slint draws the interface, and rodio plays the sound. It opens full screen, you can fly it with a gamepad, and it can play your own music files.',
      action: 'Download',
      points: [
        {
          title: 'Play it with a gamepad',
          body: 'Fly around with the sticks. Press A for the drop, which yanks the camera back, or B for the orbit, a full 360° turn.',
        },
        {
          title: 'Colour by height',
          body: 'Switch between one coloured light over the whole city and a separate colour for each building height, in 16 or 64 slices.',
        },
        {
          title: 'From desktop to mobile',
          body: 'Binaries are available for macOS, Linux and Windows. For iOS and Android, build it from source.',
        },
      ],
      alt: 'The mln-rs + Slint edition: buildings on a black-and-white map are coloured by height in cyan, blue, purple and yellow.',
    },
  },
  localMusic: {
    title: 'Local Music: use your own collection',
    body: [
      'The Local Music button switches the list from the Otherman Records catalogue to your own albums. It plays FLAC, MP3 and AAC (.m4a / .aac) files and reads their tags to group them into albums.',
      'On Linux it reads <code>~/Music</code> automatically. On macOS, set the <code>OSM_SOUND_DEMO_MUSIC</code> environment variable to your music folder to turn it on. It is not available on iOS or Android.',
    ],
  },
  build: {
    title: 'Run it from source',
    note: 'The downloadable binaries are not signed. On macOS, run <code>xattr -d com.apple.quarantine osm-sound-demo-slint</code> after unpacking, then start the app.',
  },
  how: {
    title: 'How sound becomes height',
    body: [
      'The sound being played is split into 16 frequency bands, and the strength of each band sets how tall its buildings are drawn. Low notes move the low buildings; high notes move the skyscrapers.',
      'The chart shows real values: the track in the footage, run through the mln-rs + Slint edition’s analyser. Each bar has the same colour as its buildings in the video.',
    ],
    videoAlt: 'Footage of the mln-rs + Slint edition, with buildings moving in time with the chart.',
    chartAlt:
      'Bar chart of the strength of 16 frequency bands, shown as building heights. Low notes are on the left, high notes on the right.',
    low: 'Low buildings',
    high: 'Tall buildings',
  },
  compare: {
    title: 'The three editions compared',
    label: 'Comparison of the three editions',
    rows: [
      ['Runs on', 'Browser', 'Browser', 'macOS / Linux / Windows / iOS / Android'],
      ['Language', 'TypeScript', 'TypeScript', 'Rust, Slint'],
      ['Map renderer', 'MapLibre GL JS', 'MapLibre Navara (Rust/WASM + Three.js)', 'mln-rs (wgpu)'],
      ['Map style', 'Black-and-white toner', 'Dark palette set in code', 'Black-and-white toner'],
      [
        'Music',
        'Otherman Records',
        'Otherman Records',
        'Otherman Records, your own FLAC / MP3 / AAC files (Linux, macOS)',
      ],
      ['Playback and analysis', 'Web Audio API', 'Web Audio API', 'rodio + its own FFT'],
      ['Frequency bands', '16, equal widths', '16, equal widths', '16, logarithmic'],
      ['Controls', 'Mouse, touch', 'Mouse, touch', 'Mouse, touch, keyboard, gamepad'],
      ['Code licence', 'MIT', 'BSD 3-Clause', 'MIT'],
    ],
  },
  cities: {
    title: 'Pick a city',
    body: 'Every edition has a menu that takes you to 12 places. These links open the MapLibre GL JS edition right there. Choose a release and press play.',
    names: {
      tokyo: 'Tokyo',
      osaka: 'Osaka',
      sapporo: 'Sapporo',
      hiroshima: 'Hiroshima',
      fukuoka: 'Fukuoka',
      sendai: 'Sendai',
      kyoto: 'Kyoto',
      shimane: 'Shimane',
      firenze: 'Florence',
      prishtina: 'Prishtina',
      nairobi: 'Nairobi',
      manila: 'Manila',
    },
  },
  vj: {
    title: 'Use it for VJing',
    body: [
      'All three editions have a VJ mode. It analyses a live audio input instead of the built-in player, so the city reacts to a DJ set or a live show, ready to project.',
      'To use the sound your computer is playing, route its output to an input: with Loopback.app on macOS, or PipeWire and Helvum on Linux. In the web editions, VJ mode is for desktop browsers.',
    ],
  },
  credits: [
    {
      title: 'Music',
      body: 'All music that comes with the demos is from <a href="https://www.otherman-records.com/">Otherman Records</a> (CC BY-NC 2.1 JP). The footage on this page moves to <a href="https://www.otherman-records.com/releases/OTMN004">“byoooki the lovegirl” by miii</a>.',
    },
    {
      title: 'Maps',
      body: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>, <a href="https://openmaptiles.org/">© OpenMapTiles</a>. Tiles are served by <a href="https://openstreetmap.jp/">OpenStreetMap Japan</a>.',
    },
    {
      title: 'Made by',
      body: '<a href="https://github.com/smellman">Taro Matsuzawa (smellman)</a>. The original idea comes from Mapbox’s <a href="https://docs.mapbox.com/mapbox-gl-js/example/dancing-buildings/">Dancing buildings</a> example.',
    },
  ],
}
