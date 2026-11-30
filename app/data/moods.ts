export type MoodId =
  | 'romantic'
  | 'erotic'
  | 'sad'
  | 'nostalgic'
  | 'tender'
  | 'restless'
  | 'hopeful'
  | 'wry'

export interface ShaderUniforms {
  colorA: string
  colorB: string
  colorC: string
  scale: number
  seed: number
  grain: number
  speed: number
  textureMode: number
}

export interface PoemSample {
  title: string
  stanzas: string[]
}

export interface MoodDefinition {
  id: MoodId
  label: string
  // Status label shown in the mood field header when a photo is active (poesiapics.pen Direction B)
  fieldStateLabel: string
  // Signature mood swatch colors (used before a photo is chosen)
  colorA: string
  colorB: string
  colorC: string
  swatchSeed: number
  // Mood-driven shader parameters applied over the photo's modulated palette
  textureMode: number
  textureScale: number
  textureGrain: number
  textureSpeed: number
  samplePoem: PoemSample
}

export const NEUTRAL_SHADER: ShaderUniforms = {
  colorA: '#E2E2E2',
  colorB: '#F1F1F1',
  colorC: '#CDCDCD',
  scale: 2.4,
  seed: 3,
  grain: 0.06,
  speed: 0.03,
  textureMode: 0,
}

export const DEFAULT_SAMPLE_PHOTO = {
  url: 'https://images.unsplash.com/photo-1559308639-14b345971db7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3OTYwNjc3NTR8&ixlib=rb-4.1.0&q=80&w=1080',
  fileName: 'harbour-at-dusk.jpg',
}

export const MOODS: MoodDefinition[] = [
  {
    id: 'romantic',
    label: 'Romantic',
    fieldStateLabel: 'photo palette · romantic silk',
    colorA: '#D94A5A',
    colorB: '#F2A7A0',
    colorC: '#7A1F3D',
    swatchSeed: 4,
    textureMode: 1,
    textureScale: 1.7,
    textureGrain: 0.055,
    textureSpeed: 0.04,
    samplePoem: {
      title: 'Where the evening leaned in',
      stanzas: [
        'We stood where the light stayed warm\na little past its promised hour,\nas if the sky had heard your name.',
        'Everything ordinary softened at the edge:\nthe salt on the rail, the hush of the tide,\nthe coat you folded over my shoulder.',
        'If tomorrow asks what we kept,\nI will point to this small frame\nand say: the whole world held its breath.',
      ],
    },
  },
  {
    id: 'erotic',
    label: 'Erotic',
    fieldStateLabel: 'photo palette · erotic velvet',
    colorA: '#8E1B2E',
    colorB: '#E0562F',
    colorC: '#1E0A12',
    swatchSeed: 3,
    textureMode: 2,
    textureScale: 1.9,
    textureGrain: 0.055,
    textureSpeed: 0.035,
    samplePoem: {
      title: 'Low fever at dusk',
      stanzas: [
        'The dark comes in slowly, collar undone,\nleaving amber along the glass\nwhere your palm still warms the sill.',
        'Nothing here asks to be explained —\nonly the quiet pull of breath,\nthe rustle of linen against the floor.',
        'Stay until the horizon cools to ash\nand the last lamp gives up\ntrying to keep us polite.',
      ],
    },
  },
  {
    id: 'sad',
    label: 'Sad',
    fieldStateLabel: 'photo palette · sad rain',
    colorA: '#3F5873',
    colorB: '#9FB2C2',
    colorC: '#1C2633',
    swatchSeed: 8,
    textureMode: 3,
    textureScale: 2.3,
    textureGrain: 0.06,
    textureSpeed: 0.05,
    samplePoem: {
      title: 'After the last ferry',
      stanzas: [
        'The water settles back to slate\nwith the patience of a room\nnobody plans to enter again.',
        'A single rope knocks on the pier,\nmarking time for two coats\nthat already took separate trains.',
        'Even the clouds drift out of frame\nas if polite enough not to stare\nat what stays behind.',
      ],
    },
  },
  {
    id: 'nostalgic',
    label: 'Nostalgic',
    fieldStateLabel: 'photo palette · nostalgic wash',
    colorA: '#B06A2A',
    colorB: '#4F7690',
    colorC: '#33222C',
    swatchSeed: 3,
    textureMode: 0,
    textureScale: 2.4,
    textureGrain: 0.06,
    textureSpeed: 0.03,
    samplePoem: {
      title: 'What the water kept',
      stanzas: [
        'The boats have not moved\nsince you last counted them —\nfour, and the one with no name.',
        'Evening lays its copper down\nthe way she laid the table:\nslowly, for people already late.',
        'I was nine here. I am nine here still,\nsomewhere under the reflection\nwhere the light keeps its old address.',
      ],
    },
  },
  {
    id: 'tender',
    label: 'Tender',
    fieldStateLabel: 'photo palette · tender halo',
    colorA: '#F0B8A8',
    colorB: '#C9D6B8',
    colorC: '#E88F7A',
    swatchSeed: 10,
    textureMode: 4,
    textureScale: 1.5,
    textureGrain: 0.045,
    textureSpeed: 0.025,
    samplePoem: {
      title: 'Small mercies in late light',
      stanzas: [
        'Nothing needed to be grand today —\nonly the pale warmth on the wall\nand the quiet hum of the kettle.',
        'You left your keys beside the bowl\nthe way people leave a lantern lit\nfor someone almost home.',
        'How gently a single second holds\nwhen nobody tries to hurry it\ninto becoming a memory.',
      ],
    },
  },
  {
    id: 'restless',
    label: 'Restless',
    fieldStateLabel: 'photo palette · restless ripples',
    colorA: '#D8E04A',
    colorB: '#2F6B5B',
    colorC: '#101A16',
    swatchSeed: 17,
    textureMode: 5,
    textureScale: 2.2,
    textureGrain: 0.065,
    textureSpeed: 0.08,
    samplePoem: {
      title: 'Engine still ticking',
      stanzas: [
        'The frame barely holds the wind —\nevery shadow pulling at its anchor\nlike a train bored of the platform.',
        'We packed too fast, forgot the map,\nand still the road ahead tastes sharp\nas rain on warm asphalt.',
        'Don’t ask me to stay still for the shot;\nthe best part of this hour\nis already two miles down the coast.',
      ],
    },
  },
  {
    id: 'hopeful',
    label: 'Hopeful',
    fieldStateLabel: 'photo palette · hopeful sun-shafts',
    colorA: '#F4D35E',
    colorB: '#7FC8A9',
    colorC: '#3A86C8',
    swatchSeed: 17,
    textureMode: 6,
    textureScale: 2.0,
    textureGrain: 0.05,
    textureSpeed: 0.04,
    samplePoem: {
      title: 'Clear weather ahead',
      stanzas: [
        'Look how the cloud line lifts at last,\nopening a clean band of blue\nwide enough for a new beginning.',
        'Every window catches its share of gold,\nas if the morning decided early\nto forgive whatever yesterday weighed.',
        'Step out before the dew has dried —\nthe day is still unwritten\nand already on our side.',
      ],
    },
  },
  {
    id: 'wry',
    label: 'Wry',
    fieldStateLabel: 'photo palette · wry offset',
    colorA: '#B8B8B0',
    colorB: '#5A6B4A',
    colorC: '#E0703A',
    swatchSeed: 20,
    textureMode: 7,
    textureScale: 2.2,
    textureGrain: 0.075,
    textureSpeed: 0.03,
    samplePoem: {
      title: 'Postcard from the minor leagues',
      stanzas: [
        'Nature put on its finest sunset\nfor an audience of four parked boats\nand one photographer missing dinner.',
        'Everyone swears the horizon means something,\nthough mostly it means the bar closes\nin forty-five minutes.',
        'Still, I kept the picture —\neven irony likes a good reflection\nwhen nobody is looking.',
      ],
    },
  },
]

export const MOODS_BY_ID: Record<MoodId, MoodDefinition> = MOODS.reduce(
  (acc, mood) => {
    acc[mood.id] = mood
    return acc
  },
  {} as Record<MoodId, MoodDefinition>
)
