export const GENRES = [
  'Fiction', 'Non-Fiction', 'Mystery', 'Science Fiction', 'Fantasy',
  'Biography', 'History', 'Romance', 'Thriller', 'Self-Help', 'Science', 'Children',
];

export const GENRE_COLORS = {
  'Fiction':        { spine: '#3D4FA0', badge: '#DDE0F5', text: '#2D3A7A' },
  'Non-Fiction':    { spine: '#2A7A6F', badge: '#D4EDEA', text: '#1E5A52' },
  'Mystery':        { spine: '#5A3A7A', badge: '#EDE6F7', text: '#3E2660' },
  'Science Fiction':{ spine: '#1A6A8A', badge: '#D8EEF7', text: '#0E4A63' },
  'Fantasy':        { spine: '#7A4A2A', badge: '#F5E6D8', text: '#5A3418' },
  'Biography':      { spine: '#C8882A', badge: '#F5E6CC', text: '#8A5C10' },
  'History':        { spine: '#5A6A2A', badge: '#E8EDCC', text: '#3A4818' },
  'Romance':        { spine: '#C04B7A', badge: '#F5D9E8', text: '#8A2A52' },
  'Thriller':       { spine: '#C04B3A', badge: '#F5DDD9', text: '#8A2A1C' },
  'Self-Help':      { spine: '#3A7A4A', badge: '#D9EDE0', text: '#24532E' },
  'Science':        { spine: '#2A5A9A', badge: '#D5E5F7', text: '#1A3A6A' },
  'Children':       { spine: '#8A7A2A', badge: '#F5EFC0', text: '#5A4E18' },
};

export const getGenreStyle = (genre) =>
  GENRE_COLORS[genre] || { spine: '#888', badge: '#eee', text: '#444' };
