import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface SearchRequestFilter {
	[filterId: string]: string[]
}
interface FilterState {
	filters: SearchRequestFilter
	setFilters: (newFilters: SearchRequestFilter) => void
	clearFilters: () => void
}

export const useFilterStore = create<FilterState>()(
	persist(
		set => ({
			filters: {},
			setFilters: newFilters => set({ filters: newFilters }),
			clearFilters: () => set({ filters: {} })
		}),
		{
			name: 'filters-storage'
		}
	)
)
