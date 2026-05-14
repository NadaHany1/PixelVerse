export type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type MoviesResponse = {
  dates?: {
    maximum: string;
    minimum: string;
  };
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

export type CastMember = {
  id: number;
  name: string;
  profile_path: string | null;
  character: string;
  order: number;
};

export type Review = {
  id: string;
  author: string;
  author_details: {
    name: string;
    username: string;
    avatar_path: string | null;
    rating: number;
  };
  content: string;
  created_at: string;
  updated_at: string;
  url: string;
};

export type Keyword = {
  id: number;
  name: string;
};

// export type AppReview = {
//   id: string;
//   source: "tmdb" | "local";
//   movieId: number;
//   user: {
//     name: string;
//     username?: string;
//     avatar?: string | null;
//   };
//   content: string;
//   rating?: number | null;
//   createdAt: string;
//   isEditable: boolean;
// };