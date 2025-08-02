import { X } from "@/icons/X";
import { useRef } from "react";
import { Search as SearchIcon } from "@/icons/Search";
import { useStoreSearch } from "@/stores/storeSearch";
import { useStoreFiles } from "@/stores/storeFiles";
import { Track } from "./Track";
import { usePlayAudio } from "@/hooks/usePlayAudio";
import { useStoreTrack } from "@/stores/storeTrack";

export const Search = () => {
  const searchText = useStoreSearch((state) => state.searchText);
  const setSearchText = useStoreSearch((state) => state.setSearchText);
  const inputRef = useRef<HTMLInputElement>(null);
  const { files } = useStoreFiles();
  const filter = useStoreSearch((state) => state.filter);
  const setFilter = useStoreSearch((state) => state.setFilter);
  const { playAudio } = usePlayAudio();
  const { track } = useStoreTrack();

  const clearInput = () => {
    setSearchText("");
    inputRef.current?.focus();
    setFilter([]);
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
    if (e.target.value.trim() === "") {
      setFilter([]);
      return;
    }
    const res = files.filter((file) =>
      file.metadata.title.toLowerCase().includes(e.target.value.toLowerCase())
    );

    setFilter(res);
  };

  return (
    <div className="w-full grid grid-rows-[auto,1fr] h-full rounded-lg">
      <form className="mb-2 sticky top-2" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search" className="sr-only">
          Search
        </label>
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <SearchIcon />
          </div>
          <input
            ref={inputRef}
            type="text"
            id="search"
            placeholder="Buscar"
            value={searchText}
            onChange={handleOnChange}
            autoFocus
            className="w-full pl-11 pr-11 py-2 bg--200 bg-neutral-200/75 dark:bg-neutral-900/75 rounded-full text-sm outline-none cursor-pointer"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
            <button
              className="rounded-full cursor-pointer active:bg-gray-400/50 dark:active:bg-gray-500/50"
              onClick={clearInput}
              type="button"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>
      </form>
      {filter.length > 0 && (
        <div className="w-full h-full">
          <ul>
            {filter.map((item) => (
              <li
                key={item.id}
                onClick={() => playAudio(item, item.index)}
                className={`hover:bg-neutral-300/50 dark:hover:bg-neutral-700/50 rounded-lg cursor-pointer p-2 ${
                  item.id === track?.id && "bg-neutral-300/50 dark:bg-neutral-700/50"
                }`}
              >
                <Track metadata={item.metadata} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
