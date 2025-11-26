import { produce } from "immer";
import { create } from "zustand";

type SearchParams = {
  searchKey: string | null;
  setSearchKey: (payload?: string | null) => void;
};

export const useSearch = create<SearchParams>()((set) => ({
  searchKey: "hi",
  setSearchKey: (payload) =>
    set(
      produce((state) => {
        state.searchKey = payload;
      })
    ),
}));
