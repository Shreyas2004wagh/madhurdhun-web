// Mock database for songs
const songs = [
  { id: 1, title: 'Kesariya', artist: 'Arijit Singh', album: 'Brahmastra', duration: '4:28' },
  { id: 2, title: 'Tum Hi Ho', artist: 'Arijit Singh', album: 'Aashiqui 2', duration: '4:22' },
  { id: 3, title: 'Kun Faya Kun', artist: 'A.R. Rahman', album: 'Rockstar', duration: '7:53' },
  { id: 4, title: 'Dil Diyan Gallan', artist: 'Atif Aslam', album: 'Tiger Zinda Hai', duration: '4:20' }
];

let nextId = 5;

// Find all songs
export const findMany = async () => {
  return songs;
};

// Find a single song by ID
export const findById = async (id) => {
  return songs.find((song) => song.id === parseInt(id));
};

// Create a new song
export const create = async (songData) => {
  const newSong = {
    id: nextId++,
    title: songData.title,
    artist: songData.artist,
    album: songData.album || 'Single',
    duration: songData.duration || '3:00',
  };
  songs.push(newSong);
  return newSong;
};
