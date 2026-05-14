import { TMDBMovieCreditsResponse } from "@/types/TMDB";

import { CastMember } from "@/types/movie";

export function normalizeCast(data: TMDBMovieCreditsResponse): CastMember[] {
  return data.cast.map((person) => ({
    id: person.id,
    name: person.name,
    profile_path: person.profile_path,
    character: person.character,
    order: person.order,
  }));
}
