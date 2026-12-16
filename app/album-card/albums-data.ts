import type { Album } from './components/album-card-experience';

const song = (title: string, duration: string) => ({ title, duration });

export const albums: Album[] = [
  {
    id: 'fwn',
    coverSrc: '/album-card/am-cover.webp',
    artist: 'Arctic Monkeys',
    albumTitle: 'Favorite Worst Nightmare',
    pageBackground: '#262626',
    carouselBackground: '#050505',
    songs: [
      song('Brianstorm', '3:02'),
      song('Teddy Picker', '3:25'),
      song('Fluorescent Adolescent', '3:16'),
      song('505', '3:15'),
      song('Only Ones Who Know', '3:05'),
      song('Do Me a Favour', '3:27'),
      song('Old Yellow Bricks', '3:11'),
      song('Balaclava', '2:49'),
      song('D Is for Dangerous', '2:16'),
      song('This House Is a Circus', '3:09'),
      song('If You Were There, Beware', '4:34')
    ]
  },
  {
    id: 'wpsiam',
    coverSrc: '/album-card/wpsiam.png',
    artist: 'Arctic Monkeys',
    albumTitle: "Whatever People Say I Am, That's What I'm Not",
    pageBackground: '#1c2426',
    carouselBackground: '#050505',
    songs: [
      song('The View From The Afternoon', '3:38'),
      song('I Bet You Look Good On The Dancefloor', '2:53'),
      song('Fake Tales Of San Francisco', '2:57'),
      song('Dancing Shoes', '2:21'),
      song("You Probably Couldn't See For The Lights But You Were Staring Straight At Me", '2:10'),
      song('Still Take You Home', '2:53'),
      song('Riot Van', '2:14'),
      song('Red Light Indicates Doors Are Secured', '2:23'),
      song('Mardy Bum', '2:55'),
      song('Perhaps Vampires Is A Bit Strong But…', '4:28'),
      song('When The Sun Goes Down', '3:20'),
      song('From The Ritz To The Rubble', '3:13'),
      song('A Certain Romance', '5:31')
    ]
  },
  {
    id: 'hmhas',
    coverSrc: '/album-card/hmhas.png',
    artist: 'Billie Eilish',
    albumTitle: 'HIT ME HARD AND SOFT',
    pageBackground: '#0a1520',
    carouselBackground: '#050505',
    songs: [
      song('SKINNY', '3:40'),
      song('LUNCH', '3:00'),
      song('CHIHIRO', '5:04'),
      song('BIRDS OF A FEATHER', '3:31'),
      song('WILDFLOWER', '4:22'),
      song('THE GREATEST', '4:54'),
      song("L'AMOUR DE MA VIE", '5:34'),
      song('THE DINER', '3:07'),
      song('BITTERSUITE', '4:59'),
      song('BLUE', '5:44')
    ]
  },
  {
    id: 'clancy',
    coverSrc: '/album-card/clancy.png',
    artist: 'Twenty One Pilots',
    albumTitle: 'Clancy',
    pageBackground: '#6b0f12',
    carouselBackground: '#050505',
    songs: [
      song('Overcompensate', '3:56'),
      song('Next Semester', '3:54'),
      song('Backslide', '3:00'),
      song('Midwest Indigo', '3:16'),
      song('Routines In The Night', '3:22'),
      song('Vignette', '3:22'),
      song("The Craving (Jenna's Version)", '2:54'),
      song('Lavish', '2:38'),
      song('Navigating', '3:43'),
      song('Snap Back', '3:30'),
      song('Oldies Station', '3:48'),
      song('At The Risk Of Feeling Dumb', '3:23'),
      song('Paladin Strait', '6:28')
    ]
  },
  {
    id: 'master-of-puppets',
    coverSrc: '/album-card/master-of-puppets.png',
    artist: 'Metallica',
    albumTitle: 'Master Of Puppets',
    pageBackground: '#2a0808',
    carouselBackground: '#050505',
    songs: [
      song('Battery', '5:13'),
      song('Master of Puppets', '8:36'),
      song('The Thing That Should Not Be', '6:37'),
      song('Welcome Home (Sanitarium)', '6:28'),
      song('Disposable Heroes', '8:17'),
      song('Leper Messiah', '5:40'),
      song('Orion', '8:28'),
      song('Damage, Inc.', '5:33')
    ]
  }
];
