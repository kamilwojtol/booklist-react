export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: Genre;
}

export type Genre = "Fantasy" | "Crime" | "Novel";
