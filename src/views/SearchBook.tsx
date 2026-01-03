import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SearchBook() {
  return (
    <section id="search-book">
      <div className="flex gap-2 px-2 mt-2">
        <Input
          className="text-whiteblock w-full text-sm text-gray-500 cursor-pointer"
          type="text"
          id="search-book"
          name="search-book"
        />
        <Button>Search Book</Button>
      </div>
    </section>
  );
}
