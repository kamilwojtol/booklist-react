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
import { Button } from "@/components/ui/button";

export default function AddBook() {
  const [newBook, setNewBook] = useState<Book>({
    id: 0,
    title: "",
    author: "",
    year: 0,
    genre: "Crime",
  });

  function setNewBookProperty(
    event: ChangeEvent<HTMLInputElement>,
    property: keyof Book
  ): void {
    const raw = event.target.value;

    if (property === "year") {
      if (raw === "") {
        setNewBook((prev) => ({ ...prev, [property]: 0 } as Book));
        return;
      }

      const numeric = (event.target as HTMLInputElement).valueAsNumber;
      if (Number.isNaN(numeric)) {
        console.error("Invalid number for yearOfPublication:", raw);
        return;
      }

      setNewBook((prev) => ({ ...prev, [property]: numeric } as Book));
      return;
    }

    setNewBook((prev) => ({ ...prev, [property]: raw } as Book));
  }

  function setNewBookGenre(selectedGenre: Genre): void {
    setNewBook({
      ...newBook,
      genre: selectedGenre,
    });
  }

  async function addBookToShelf(
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();
    try {
      const response = await fetch("https://localhost:7148/api/AddBook", {
        method: "POST",
        body: JSON.stringify(newBook),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  function isNewBookNotValid(): boolean {
    if (newBook.title === "" || newBook.author === "" || newBook.year === 0) {
      return true;
    }

    return false;
  }

  return (
    <div className="flex justify-center flex-col">
      <h2 className="mt-3 ml-2">Add Book</h2>
      <form
        className="mx-auto w-1/3"
        onSubmit={(event) => {
          addBookToShelf(event);
        }}
      >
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
            value={newBook.year}
            onChange={(e) => {
              e.preventDefault();
              setNewBookProperty(e, "year");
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
        <div className="flex justify-center mt-4">
          <Button
            type="submit"
            className="block rounded-lg bg-green-600 hover:bg-green-700 px-3 py-1.5 text-sm/6 cursor-pointer w-40"
            disabled={isNewBookNotValid()}
          >
            Add Book
          </Button>
        </div>
      </form>
    </div>
  );
}
