import { MoviesResponse, Movie, CastMember, Review, Keyword } from "@/types/movie";
import axios from "axios";
import { TMDBMovieCreditsResponse } from "@/types/TMDB";
import { normalizeCast } from "@/lib/movies/normalizeCast";

const fetchMovies = async (endpoint: string): Promise<MoviesResponse> => {
  try {
    const res = await axios.get<MoviesResponse>(
      `https://api.themoviedb.org/3/movie/${endpoint}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    console.log(res.data)
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch ${endpoint} movies:`, error);
    throw error;
  }
};

export const getNowPlayingMovies = () => fetchMovies("now_playing");
export const getPopularMovies = () => fetchMovies("popular");
export const getTopMovies = () => fetchMovies("top_rated");
export const getUpcomingMovies = () => fetchMovies("upcoming");



export const getMovieById = async (id: number): Promise<Movie> => {
  try {
    const res = await axios.get<Movie>(
      `https://api.themoviedb.org/3/movie/${id}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch movie with ID ${id}:`, error);
    throw error;
  }
};


export const getCast = async (id: number): Promise<CastMember[]> => {
  try {
    const res = await axios.get<TMDBMovieCreditsResponse>(
      `https://api.themoviedb.org/3/movie/${id}/credits`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    const normalizedData = normalizeCast(res.data)
    return normalizedData;
  } catch (error) {
    console.error(`Failed to fetch cast for movie with ID ${id}:`, error);
    throw error;
  }
};


// there is some future work to do here
//
// TODO: Normalize review data
export const getReviews = async (id: number): Promise<Review> => {
  try {
    const res = await axios.get<Review>(
      `https://api.themoviedb.org/3/movie/${id}/reviews`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch reviews for movie with ID ${id}:`, error);
    throw error;
  }
};


// get similar movies
export const getSimilarMovies = async (id: number): Promise<MoviesResponse[]> => {
  try {
    const res = await axios.get<MoviesResponse[]>(
      `https://api.themoviedb.org/3/movie/${id}/similar`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch similar movies for movie with ID ${id}:`, error);
    throw error;
  }
};



export const getKeywords = async (id: number): Promise<Keyword> => {
  try {
    const res = await axios.get<Keyword>(
      `https://api.themoviedb.org/3/movie/${id}/keywords`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    return res.data;
  } catch (error) {
    console.error(`Failed to fetch keywords for movie with ID ${id}:`, error);
    throw error;
  }
};


// TODO: implement getMovieByKeyword function