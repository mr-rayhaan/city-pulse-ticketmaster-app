import { create } from "zustand";
import { storage } from "../storage/storage";

type FavState = {
  ids: string[];
  initialized: boolean;
  toggle: (id: string) => void;
  hydrate: () => Promise<void>;
};

export const useFavorites = create<FavState>((set, get) => ({
  ids: [],
  initialized: false,
  toggle: (id) => {
    const setIds = new Set(get().ids);
    if (setIds.has(id)) setIds.delete(id); else setIds.add(id);
    const next = Array.from(setIds);
    set({ ids: next });
    storage.set("@favs", next);
  },
  hydrate: async () => {
    const saved = await storage.get<string[]>("@favs", []);
    set({ ids: saved, initialized: true });
  }
}));
