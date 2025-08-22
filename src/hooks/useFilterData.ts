import { useQuery } from '@tanstack/react-query'

import type { FilterBase } from '@/shared/api/types/Filter'

const fetchFilters = async (): Promise<FilterBase[]> => {
	const result = await fetch('/public/filterData.json')
	if (!result.ok) {
		throw new Error('Failed to load Filters data')
	}
	const data = (await result.json()) as FilterBase[]
	return data
}

export const useFilterData = () => {
	return useQuery<FilterBase[]>({
		queryKey: ['filters'],
		queryFn: fetchFilters,
		staleTime: Infinity
	})
}
