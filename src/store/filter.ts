import { create } from 'zustand'

import type { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

type FilterState = {
	saved: SearchRequestFilter | null
	newFilters: SearchRequestFilter | null
	setNewFilters: (newFilterData: SearchRequestFilter) => void
	saveNewFiltersData: () => void
	discardNewFiltersData: () => void
}
export const useFilterState = create<FilterState>((set, get) => ({
	saved: null,
	newFilters: null,
	setNewFilters: newFilterdata => set({ newFilters: newFilterdata }),
	saveNewFiltersData: () => set({ saved: get().newFilters }),
	discardNewFiltersData: () => set({ newFilters: null })
}))
