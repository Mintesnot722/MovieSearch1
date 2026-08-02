export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

export type SearchResponse = {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
};
