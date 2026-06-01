export const featuredPlaylists = [
  {
    id: 'p1',
    title: 'Late Night Sessions',
    description: 'Smooth grooves for the midnight hour',
    cover: null,
    gradient: ['#1a1a4e', '#0d2b6e'],
    tracks: 24,
  },
  {
    id: 'p2',
    title: 'Classic Miles',
    description: 'The essential Miles Davis collection',
    cover: null,
    gradient: ['#0a3d2e', '#1a6b4e'],
    tracks: 18,
  },
  {
    id: 'p3',
    title: 'Blue Note Icons',
    description: 'Legends of the Blue Note label',
    cover: null,
    gradient: ['#3d1a0a', '#7a3010'],
    tracks: 32,
  },
  {
    id: 'p4',
    title: 'Bebop Essentials',
    description: 'Charlie Parker, Dizzy, and friends',
    cover: null,
    gradient: ['#2a0a3d', '#5a1a7a'],
    tracks: 20,
  },
];

export const albums = [
  {
    id: 'a1',
    title: 'Kind of Blue',
    artist: 'Miles Davis',
    year: 1959,
    gradient: ['#0a1628', '#1a3a6e'],
    tracks: [
      { id: 't1', title: 'So What', duration: '9:22', artist: 'Miles Davis' },
      { id: 't2', title: 'Freddie Freeloader', duration: '9:46', artist: 'Miles Davis' },
      { id: 't3', title: 'Blue in Green', duration: '5:37', artist: 'Miles Davis' },
      { id: 't4', title: 'All Blues', duration: '11:33', artist: 'Miles Davis' },
      { id: 't5', title: 'Flamenco Sketches', duration: '9:26', artist: 'Miles Davis' },
    ],
  },
  {
    id: 'a2',
    title: 'A Love Supreme',
    artist: 'John Coltrane',
    year: 1965,
    gradient: ['#1a0a2e', '#3d1a6e'],
    tracks: [
      { id: 't6', title: 'Acknowledgement', duration: '7:46', artist: 'John Coltrane' },
      { id: 't7', title: 'Resolution', duration: '7:23', artist: 'John Coltrane' },
      { id: 't8', title: 'Pursuance', duration: '10:52', artist: 'John Coltrane' },
      { id: 't9', title: 'Psalm', duration: '7:09', artist: 'John Coltrane' },
    ],
  },
  {
    id: 'a3',
    title: 'Time Out',
    artist: 'Dave Brubeck Quartet',
    year: 1959,
    gradient: ['#0a2a1a', '#1a5a3a'],
    tracks: [
      { id: 't10', title: 'Blue Rondo à la Turk', duration: '6:44', artist: 'Dave Brubeck' },
      { id: 't11', title: "Take Five", duration: '5:24', artist: 'Dave Brubeck' },
      { id: 't12', title: 'Three to Get Ready', duration: '5:24', artist: 'Dave Brubeck' },
      { id: 't13', title: 'Kathy\'s Waltz', duration: '4:48', artist: 'Dave Brubeck' },
    ],
  },
  {
    id: 'a4',
    title: 'Moanin\'',
    artist: 'Art Blakey',
    year: 1958,
    gradient: ['#2e1a0a', '#6e3a1a'],
    tracks: [
      { id: 't14', title: 'Moanin\'', duration: '9:15', artist: 'Art Blakey' },
      { id: 't15', title: 'Are You Real', duration: '4:02', artist: 'Art Blakey' },
      { id: 't16', title: 'Along Came Betty', duration: '5:07', artist: 'Art Blakey' },
      { id: 't17', title: 'The Drum Thunder Suite', duration: '7:28', artist: 'Art Blakey' },
    ],
  },
  {
    id: 'a5',
    title: 'Getz/Gilberto',
    artist: 'Stan Getz & João Gilberto',
    year: 1964,
    gradient: ['#1a2e0a', '#3a6e1a'],
    tracks: [
      { id: 't18', title: 'The Girl from Ipanema', duration: '5:20', artist: 'Stan Getz' },
      { id: 't19', title: 'Doralice', duration: '3:52', artist: 'Stan Getz' },
      { id: 't20', title: 'Para Machuchar Meu Coração', duration: '4:07', artist: 'Stan Getz' },
    ],
  },
  {
    id: 'a6',
    title: 'Somethin\' Else',
    artist: 'Cannonball Adderley',
    year: 1958,
    gradient: ['#2e0a1a', '#6e1a3a'],
    tracks: [
      { id: 't21', title: 'Autumn Leaves', duration: '10:45', artist: 'Cannonball Adderley' },
      { id: 't22', title: 'Love for Sale', duration: '8:17', artist: 'Cannonball Adderley' },
      { id: 't23', title: 'Somethin\' Else', duration: '7:13', artist: 'Cannonball Adderley' },
    ],
  },
];

export const artists = [
  { id: 'ar1', name: 'Miles Davis', genre: 'Modal Jazz', gradient: ['#0a1a4e', '#1a3a9e'] },
  { id: 'ar2', name: 'John Coltrane', genre: 'Avant-Garde', gradient: ['#1a0a3e', '#3a1a8e'] },
  { id: 'ar3', name: 'Dave Brubeck', genre: 'Cool Jazz', gradient: ['#0a2e1a', '#1a6e3a'] },
  { id: 'ar4', name: 'Art Blakey', genre: 'Hard Bop', gradient: ['#2e1a0a', '#6e3a1a'] },
  { id: 'ar5', name: 'Bill Evans', genre: 'Post-Bop', gradient: ['#1a1a2e', '#3a3a6e'] },
  { id: 'ar6', name: 'Thelonious Monk', genre: 'Bebop', gradient: ['#2e0a2e', '#6e1a6e'] },
  { id: 'ar7', name: 'Chet Baker', genre: 'Cool Jazz', gradient: ['#0a2e2e', '#1a6e6e'] },
  { id: 'ar8', name: 'Stan Getz', genre: 'Bossa Nova Jazz', gradient: ['#1a2e0a', '#3a6e1a'] },
];

export const recentlyPlayed = [
  { id: 'r1', title: 'So What', artist: 'Miles Davis', album: 'Kind of Blue', duration: '9:22', albumId: 'a1', trackId: 't1' },
  { id: 'r2', title: 'Take Five', artist: 'Dave Brubeck', album: 'Time Out', duration: '5:24', albumId: 'a3', trackId: 't11' },
  { id: 'r3', title: 'Autumn Leaves', artist: 'Cannonball Adderley', album: "Somethin' Else", duration: '10:45', albumId: 'a6', trackId: 't21' },
  { id: 'r4', title: 'Acknowledgement', artist: 'John Coltrane', album: 'A Love Supreme', duration: '7:46', albumId: 'a2', trackId: 't6' },
];
