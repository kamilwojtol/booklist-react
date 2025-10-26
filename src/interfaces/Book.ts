export interface Book {
  id: number;
  title: string;
  author: string;
  yearOfPublication: number;
  genre: Genre;
}

export type Genre = "Fantasy" | "Crime" | "Novel";
