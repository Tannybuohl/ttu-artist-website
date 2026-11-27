export const BANDLAB_TRACKS_URL = 'https://www.bandlab.com/itsttu/music/tracks';

export type AppRoute = '/' | '/music' | '/vault' | '/about' | '/connect';

export interface TrackItem {
  rank: string;
  title: string;
  plays: string;
  playsRatio: number;
  duration?: string;
  url: string;
}

export const NAV_ROUTES: ReadonlyArray<{route: AppRoute; label: string}> = [
  {route: '/', label: 'HOME'},
  {route: '/music', label: 'MUSIC'},
  {route: '/vault', label: 'THE VAULT'},
  {route: '/about', label: 'ABOUT'},
  {route: '/connect', label: 'CONNECT'},
];

export const ARTIST_STATS = [
  {value: '1,430', label: 'followers'},
  {value: '76.2K', label: 'total plays'},
  {value: '44', label: 'tracks'},
] as const;

export const FEATURED_TRACK = {
  title: 'Dividance',
  plays: '6.49K plays',
  duration: '3:39',
  date: '23 Jul 2025',
  url: BANDLAB_TRACKS_URL,
} as const;

export const TOP_TRACKS: TrackItem[] = [
  {
    rank: '01',
    title: 'Dividance',
    plays: '6.49K',
    playsRatio: 1,
    duration: '3:39',
    url: BANDLAB_TRACKS_URL,
  },
  {
    rank: '02',
    title: 'Sticky Fingers',
    plays: '2.55K',
    playsRatio: 2.55 / 6.49,
    url: BANDLAB_TRACKS_URL,
  },
  {
    rank: '03',
    title: 'Road To Greatness',
    plays: '2.4K',
    playsRatio: 2.4 / 6.49,
    url: BANDLAB_TRACKS_URL,
  },
  {
    rank: '04',
    title: 'Kobe Beef',
    plays: '2.09K',
    playsRatio: 2.09 / 6.49,
    url: BANDLAB_TRACKS_URL,
  },
  {
    rank: '05',
    title: 'Get Whats Comin',
    plays: '1.99K',
    playsRatio: 1.99 / 6.49,
    url: BANDLAB_TRACKS_URL,
  },
  {
    rank: '06',
    title: 'Down Low',
    plays: '1.66K',
    playsRatio: 1.66 / 6.49,
    url: BANDLAB_TRACKS_URL,
  },
  {
    rank: '07',
    title: 'May Your Storms Pass',
    plays: '1.09K',
    playsRatio: 1.09 / 6.49,
    url: BANDLAB_TRACKS_URL,
  },
  {
    rank: '08',
    title: 'Real Hard Times',
    plays: '1.09K',
    playsRatio: 1.09 / 6.49,
    url: BANDLAB_TRACKS_URL,
  },
];

export const ARTIST_BIO =
  'Still learning and perfecting my voice and editing everyday but still fresh in to music makin so my best is yet to come. My genre is kinda between trap punk and hiphop even been messin with some acoustic instrumentals and loving those. Send collabs!';

export const INFLUENCES = [
  'Linkin Park',
  'Blink-182',
  'Lil Peep',
  'Juice WRLD',
] as const;

export const SOCIAL_LINKS = [
  {
    platform: 'BandLab',
    url: 'https://www.bandlab.com/itsttu',
    handle: 'bandlab.com/itsttu',
    details: ['1,430 followers', '76.2K total plays', '44 tracks'],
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
    details: ['@iamthettu'],
    accent: 'slate',
  },
] as const;

export const RAIN_IMAGE_SRC =
  '/src/assets/images/bleak_neon_rain_glass_1795805089756.jpg';
