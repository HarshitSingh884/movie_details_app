export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}


export const fetchMovies = async ({ query }: { query: string }) => {
    const endpoint = query
        ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;


    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers
    })


    if (!response.ok) {
        console.log("there is error");
        throw new Error("Failed to fetch movies", response.statusText);
    }

    const data = await response.json();
    return data.results;
}


export const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
    try{
        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?`, {
            method: 'GET',
            headers: TMDB_CONFIG.headers
        });

        if(!response.ok){
            throw new Error('Failed to fetch movie details');
        }

        const data = await response.json();
        return data;

    }catch(error){
        console.log(error);
        throw error;
    }

}


// const url = 'https://api.themoviedb.org/3/discover/movie';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0Mjg1MjIyOWQ1NGMzMzIxMTRlYjllZWM0OWQ0YTQ1ZSIsIm5iZiI6MTY4NDg0MDc3Mi40ODcsInN1YiI6IjY0NmNhMTQ0MmJjZjY3MDEzODk2OGZhZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ZEb4pMdHUk42DT6ioqBahZtsVdmlbDpM7vNQTpjNMGU'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));