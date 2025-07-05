import { X } from "@/icons/X";
import { useRef } from "react";
import { Search as SearchIcon } from "@/icons/Search";
import { useStoreSearch } from "@/stores/storeSearch";

export const Search = () => {
  const searchText = useStoreSearch((state) => state.searchText);
  const setSearchText = useStoreSearch((state) => state.setSearchText);
  const inputRef = useRef<HTMLInputElement>(null);

  const clearInput = () => {
    setSearchText("");
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO
  };

  return (
    <div className="text-white w-full grid grid-rows-[1fr] h-full rounded-lg">
      <form className="mb-2" onSubmit={handleSubmit}>
        <label htmlFor="search" className="sr-only">
          Search
        </label>
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <button type="submit">
              <SearchIcon />
            </button>
          </div>
          <input
            ref={inputRef}
            type="text"
            id="search"
            placeholder="Buscar"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full pl-11 pr-11 py-2 bg--200 hover:bg-neutral-800/75 bg-neutral-900/75 rounded-full text-sm outline-none cursor-pointer"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
            <button
              className="rounded-full cursor-pointer active:bg-gray-500/50"
              onClick={clearInput}
              type="button"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
