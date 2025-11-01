export const TMDB_CONFIG = {
  BASE_URL: `https://api.themoviedb.org/3`,
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
    accept: 'application/json',
  },
};

const url = 'https://api.themoviedb.org/3/discover/movie?include';
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization:
      'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NjZjOWQwODYzN2QzYjkxMWU4YjVjMGRkZjVjYTk5ZiIsIm5iZiI6MTc2MjAwNjk2Ny4zMDMsInN1YiI6IjY5MDYxN2I3Yzg5MDBkN2I0MDQ3MjQwYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NvgWBeytVCzNwH-QhQvCMaEqcCjBBOeBMdQsO1IPu38',
  },
};

fetch(url, options)
  .then((res) => res.json())
  .then((json) => console.log(json))
  .catch((err) => console.error(err));
