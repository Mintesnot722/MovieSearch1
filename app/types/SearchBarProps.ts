export type SearchBarProps = {
  movieTitle: string;
  setMovieTitle: React.Dispatch<React.SetStateAction<string>>;
  handleSearch: () => void;
  loading: boolean;
};
