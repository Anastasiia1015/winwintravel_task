import type { FilterChoose } from '@shared/api/types/Filter'
import { useQuery } from '@tanstack/react-query'

type FiltersPayload = { filterItems: FilterChoose[] }

const fetchFilters = async (): Promise<FiltersPayload> => {
	const result = await fetch('/filterData.json')
	if (!result.ok) {
		throw new Error('Failed to load Filters data')
	}
	const data = (await result.json()) as Promise<FiltersPayload>
	return data
}

export const useFilterData = () => {
	return useQuery<FiltersPayload>({
		queryKey: ['filters'],
		queryFn: fetchFilters,
		staleTime: Infinity
	})
}
