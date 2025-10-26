import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, type ChangeEvent } from "react";
import type { Book, Genre } from "@/interfaces/Book";

export default function AddBook() {
  const [newBook, setNewBook] = useState<Book>({
    id: 0,
    title: "",
    author: "",
    yearOfPublication: 0,
    genre: "Crime",
  });

  function setNewBookProperty(
    event: ChangeEvent<HTMLInputElement>,
    property: keyof Book
  ): void {
    console.log(event.target.value, typeof event.target.value);
    if (property === "yearOfPublication" && !Number(event.target.value)) {
      console.error("Wrong type");
      return;
    }

    setNewBook({
      ...newBook,
      [property]: event.target.value,
    });
  }

  function setNewBookGenre(selectedGenre: Genre): void {
    setNewBook({
      ...newBook,
      genre: selectedGenre,
    });
  }

  return (
    <div className="flex justify-center flex-col">
      <h2 className="mt-3 ml-2">Add Book</h2>
      <form className="mx-auto w-1/3">
        <Label
          className="d-flex flex-col mt-2 font-bold h-20 cursor-pointer"
          htmlFor="file"
        >
          Add Image
          <Input
            className=" py-2 mt-2 text-whiteblock w-full text-sm text-gray-500 cursor-pointer"
            type="file"
            id="image"
            name="image"
          />
        </Label>
        <Label className="d-flex flex-col" htmlFor="title">
          <h3 className="mt-2  font-bold">Title</h3>
          <Input
            className="mt-3 block w-full rounded-lg border-none bg-white/5 hover:bg-white/7 focus:bg-white/7 px-3 py-1.5 text-sm/6 outline-0"
            type="text"
            id="title"
            name="title"
            value={newBook.title}
            onChange={(e) => {
              e.preventDefault();
              setNewBookProperty(e, "title");
            }}
          />
        </Label>
        <Label className="d-flex flex-col mt-2" htmlFor="author">
          <h3 className="mt-2 font-bold">Author</h3>
          <Input
            className="mt-3 block w-full rounded-lg border-none bg-white/5 hover:bg-white/7 focus:bg-white/7 px-3 py-1.5 text-sm/6 outline-0"
            type="text"
            id="author"
            name="author"
            value={newBook.author}
            onChange={(e) => {
              e.preventDefault();
              setNewBookProperty(e, "author");
            }}
          />
        </Label>
        <Label className="d-flex flex-col mt-2" htmlFor="yearOfPublication">
          <h3 className="mt-2 font-bold">Year of Publication</h3>
          <Input
            className="mt-3 block w-full rounded-lg border-none bg-white/5 hover:bg-white/7 focus:bg-white/7 px-3 py-1.5 text-sm/6 outline-0"
            type="number"
            id="yearOfPublication"
            name="yearOfPublication"
            value={newBook.yearOfPublication}
            onChange={(e) => {
              e.preventDefault();
              setNewBookProperty(e, "yearOfPublication");
            }}
          />
        </Label>
        <Label className="d-flex flex-col mt-2" htmlFor="genre">
          <h3 className="mt-2  font-bold">Genre</h3>
          <Select
            name="genre"
            value={newBook.genre}
            onValueChange={(value: Genre) => {
              setNewBookGenre(value);
            }}
          >
            <SelectTrigger className="w-[180px] cursor-pointer">
              <SelectValue placeholder="Select genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                value="Fantasy"
                className="mt-3 block w-full rounded-lg border-none bg-white/5 hover:bg-white/7 focus:bg-white/7 px-3 py-1.5 text-sm/6 cursor-pointer"
              >
                Fantasy
              </SelectItem>
              <SelectItem
                value="Crime"
                className="mt-3 block w-full rounded-lg border-none bg-white/5 hover:bg-white/7 focus:bg-white/7 px-3 py-1.5 text-sm/6 cursor-pointer"
              >
                Crime
              </SelectItem>
              <SelectItem
                value="Novel"
                className="mt-3 block w-full rounded-lg border-none bg-white/5 hover:bg-white/7 focus:bg-white/7 px-3 py-1.5 text-sm/6 cursor-pointer"
              >
                Novel
              </SelectItem>
            </SelectContent>
          </Select>
        </Label>
      </form>
    </div>
  );
}
