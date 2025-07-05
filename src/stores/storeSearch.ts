import type { Files } from '@/interfaces/Files'
import { create } from 'zustand'

interface State {
  searchText: string,
  setSearchText: (search: string) => void,
  filter: Files[] | [],
  setFilter: (files: Files[] | []) => void,
}

export const useStoreSearch = create<State>()((set) => ({
  searchText: "",
  setSearchText: (search: string) => set({ searchText: search }),
  filter: [],
  setFilter: (files: Files[] | []) => set({ filter: files})
}))
