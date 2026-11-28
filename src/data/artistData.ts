export const BANDLAB_PROFILE_URL = 'https://www.bandlab.com/itsttu';
export const BANDLAB_TRACKS_URL = 'https://www.bandlab.com/itsttu/music/tracks';
export const BANDLAB_COLLECTIONS_URL =
  'https://www.bandlab.com/itsttu/music/collections';
export const ME_COLLECTION_URL =
  'https://www.bandlab.com/itsttu/collections/ff858704-37ac-ee11-8926-000d3a428257';
export const JG_COLLECTION_URL =
  'https://www.bandlab.com/itsttu/collections/bead8dd7-5093-ee11-b75e-000d3a428fff';

export type AppRoute = '/' | '/music' | '/collections' | '/about' | '/connect';

export interface TrackItem {
  rank: string;
  title: string;
  plays: string;
  playsRatio: number;
  duration?: string;
  url: string;
  cover: string;
}

export const NAV_ROUTES: ReadonlyArray<{route: AppRoute; label: string}> = [
  {route: '/', label: 'HOME'},
  {route: '/music', label: 'MUSIC'},
  {route: '/collections', label: 'COLLECTIONS'},
  {route: '/about', label: 'ABOUT'},
  {route: '/connect', label: 'CONNECT'},
];

export const ARTIST_STATS = [
  {value: '1,430', label: 'followers'},
  {value: '76.2K', label: 'total plays'},
  {value: '266', label: 'tracks'},
] as const;

export const FEATURED_TRACK = {
  title: 'Dividance',
  plays: '6.49K plays',
  duration: '3:39',
  date: '23 Jul 2025',
  url: BANDLAB_TRACKS_URL,
  cover:
    'https://bl-prod-images.azureedge.net/v1.3/songs/a99cb3e3-6580-443c-8b96-2d050cd237c0/',
} as const;

export const TOP_TRACKS: TrackItem[] = [
  {
    rank: '01',
    title: 'Dividance',
    plays: '6.49K',
    playsRatio: 1,
    duration: '3:39',
    url: BANDLAB_TRACKS_URL,
    cover:
      'https://bl-prod-images.azureedge.net/v1.3/songs/a99cb3e3-6580-443c-8b96-2d050cd237c0/',
  },
  {
    rank: '02',
    title: 'Sticky Fingers',
    plays: '2.55K',
    playsRatio: 2.55 / 6.49,
    url: BANDLAB_TRACKS_URL,
    cover:
      'https://bl-prod-images.azureedge.net/v1.3/songs/ee2fbde7-d153-4652-9b31-c5ec3e9881fa/',
  },
  {
    rank: '03',
    title: 'Road To Greatness',
    plays: '2.4K',
    playsRatio: 2.4 / 6.49,
    url: BANDLAB_TRACKS_URL,
    cover:
      'https://bl-prod-images.azureedge.net/v1.3/songs/ea34afbb-5891-4980-8e18-47f542550958/',
  },
  {
    rank: '04',
    title: 'Kobe Beef',
    plays: '2.09K',
    playsRatio: 2.09 / 6.49,
    url: BANDLAB_TRACKS_URL,
    cover:
      'https://bl-prod-images.azureedge.net/v1.3/songs/54015e8c-2c8e-47e6-99d1-7eb5009db0e6/',
  },
  {
    rank: '05',
    title: 'Get Whats Comin',
    plays: '1.99K',
    playsRatio: 1.99 / 6.49,
    url: BANDLAB_TRACKS_URL,
    cover:
      'https://bl-prod-images.azureedge.net/v1.3/songs/09fadd08-4259-4bf1-a0b2-7ebc7fcb6264/',
  },
  {
    rank: '06',
    title: 'Down Low',
    plays: '1.66K',
    playsRatio: 1.66 / 6.49,
    url: BANDLAB_TRACKS_URL,
    cover:
      'https://bl-prod-images.azureedge.net/v1.3/songs/8e981366-fe82-44b0-b3bf-bd10818dc6f7/',
  },
  {
    rank: '07',
    title: 'May Your Storms Pass',
    plays: '1.09K',
    playsRatio: 1.09 / 6.49,
    url: BANDLAB_TRACKS_URL,
    cover:
      'https://bl-prod-images.azureedge.net/v1.3/songs/dae4680b-095a-47f8-945a-a8aa5bc06083/',
  },
  {
    rank: '08',
    title: 'Real Hard Times',
    plays: '1.09K',
    playsRatio: 1.09 / 6.49,
    url: BANDLAB_TRACKS_URL,
    cover:
      'https://bl-prod-images.azureedge.net/v1.3/songs/b1988491-020a-46c0-8cfe-e10865df4ab4/',
  },
];

export const ARTIST_BIO =
  'Still learning and perfecting my voice and editing everyday but still fresh in to music makin so my best is yet to come. My genre is kinda between trap punk and hiphop even been messin with some acoustic instrumentals and loving those. Send collabs!';

export const INFLUENCES = [
  'Linkin Park',
  'Speaker Knockerz',
  'Blink-182',
  'Polo G',
  'Green Day',
  'Lil Peep',
  'Xxxtentacion',
  'Juice WRLD',
  'BLP KOSHER',
  'Lil Skies',
] as const;

export const TALENTS = ['Vocalist', 'Songwriter', '#1 Fan'] as const;

export const COLLABS_AND_FEATURES = [
  'silm3',
  'usualpluto4k',
  'kidontcare',
  'Juice WRLD remix',
] as const;

export const ME_COLLECTION_TRACKS = [
  'Lil loaded...',
  'Only Option — D38',
  'All Black',
  'Up Top',
  'New Plans',
  'For Da Haters',
  'Im ready feat kidontcare',
  '100 lines',
  'Moonlight',
  'Save me',
  'Cuttin Onions',
  'Grillin Em',
  'My Bonnie',
  'Dont Follow Instructions',
  'Peace In The Chaos',
  'Fast and Furious',
  'Delta Airlines',
  'Steppin Up',
  'Final Dayz',
  'bad news ft TTU MIKE — Kidontcare',
  'These days',
  'Im TTU',
  'Trust issues',
  'DXM',
  'Im Sorry XTTU — Kidontcare',
  'Imma Demon',
  'Lose control',
  'Do You Know? Back Straight',
  'Give n Take',
  'Bloo - Kidontcare',
  'Shaken XTTU — Kidontcare',
  'Hard as hell xTTU — Kidontcare',
  'X Hip-Hop Flute Type Beat — Kidontcare',
  'FREE Made in a lab',
  'That kush xTTU — Kidontcare',
  'She got demons',
  'Slayin Drake x 21 Savage',
  'Lookin fo me',
  '(Like Them Other Michaels) xTTU — Kidontcare',
  '(Love Invasion) xTTU — Kidontcare',
  '(MJWYBMV) xTTU. Lil Peep Type Beat.',
] as const;

export const COLLECTION_TRACK_COVERS: Record<string, string> = {
  'Im ready feat kidontcare':
    'https://bl-prod-images.azureedge.net/v1.3/users/a6db1e0d-46b7-4b5d-a31f-b2bdc74e6ef9/',
  'Im TTU':
    'https://bl-prod-images.azureedge.net/v1.3/users/a6db1e0d-46b7-4b5d-a31f-b2bdc74e6ef9/',
  'Slayin Drake x 21 Savage':
    'https://bl-prod-images.azureedge.net/v1.3/users/a6db1e0d-46b7-4b5d-a31f-b2bdc74e6ef9/',
  '(MJWYBMV) xTTU. Lil Peep Type Beat.':
    'https://bl-prod-images.azureedge.net/v1.3/songs/1046123b-3c22-4485-8871-24971db265a3/',
};

export const JG_COLLECTION_TRACKS = [
  {title: 'Precision', duration: '3:32'},
  {title: 'Put on your crown', duration: '3:08'},
  {title: 'type beats — 3omar', duration: '0:59'},
  {title: 'FREE G-Eazy x Tyga Club Type Beat 2020 — Edward', duration: '2:37'},
] as const;

export const PLATFORMS = [
  {
    platform: 'BandLab',
    url: BANDLAB_PROFILE_URL,
    handle: '@itsttu',
    details: ['1,430 followers', '76.2K total plays', '266 tracks'],
    accent: 'pink',
  },
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/t.t.u_mike',
    handle: 't.t.u_mike',
    details: ['t.t.u_mike'],
    accent: 'cyan',
  },
  {
    platform: 'TikTok',
    url: 'https://www.tiktok.com/@iamthettu',
    handle: '@iamthettu',
    details: ['253 followers', '914 likes'],
    bio: 'BandLab @itsttu for full songs P.S I barley share a fraction of my songs on here',
    accent: 'slate',
  },
  {
    platform: 'YouTube',
    url: 'https://www.youtube.com/@its_TTU',
    handle: '@its_TTU',
    details: ['1 video', 'Shaken XTTU (3:33 · 12 views)'],
    bio: 'I make a few genres of music and also make motorcycle clips for tiktok. Im new to the technical side',
    accent: 'pink',
  },
] as const;

export const RAIN_IMAGE_SRC =
  '/src/assets/images/bleak_neon_rain_glass_1795805089756.jpg';
