import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useFilterData } from '@hooks/useFilterData'
import { FilterType } from '@shared/api/types/Filter'
import { SearchRequestFilter } from '@shared/api/types/SearchRequest/SearchRequestFilter'

import { useFilterState } from '@store/filter'

type FilterWindowProps = {
	filtersOpen: boolean
	onClose: () => void
}
export const FilterWindow = ({ filtersOpen, onClose }: FilterWindowProps) => {
	const { data } = useFilterData()
	const saved = useFilterState(state => state.saved)
	const newFilters = useFilterState(state => state.newFilters)
	const setNewFilters = useFilterState(state => state.setNewFilters)
	const saveNewFiltersData = useFilterState(state => state.saveNewFiltersData)
	const discardNewFiltersData = useFilterState(
		state => state.discardNewFiltersData
	)

	const [confirmOpen, setConfirmOpen] = useState(false)

	const { t } = useTranslation('filter')

	const buildFilters = (payload: {
		filterItems: Array<{ id: string }>
	}): SearchRequestFilter => {
		return payload.filterItems.map(item => ({
			id: item.id,
			type: FilterType.OPTION,
			optionsIds: []
		}))
	}

	useEffect(() => {
		if (!filtersOpen || !data) {
			return
		}
		if (!newFilters) {
			setNewFilters(saved ?? buildFilters(data))
		}
	}, [filtersOpen, data, newFilters, saved, setNewFilters])
	const setGroupSelection = (groupId: string, ids: string[]) => {
		const curr = newFilters ?? []
		const idx = curr.findIndex(filter => filter.id === groupId)
		if (idx === -1) {
			setNewFilters([
				{ id: groupId, type: FilterType.OPTION, optionsIds: ids },
				...curr
			])
			return
		}
		const next = curr.slice()
		next[idx] = { ...next[idx], optionsIds: ids }
		setNewFilters(next)
	}
	if (!filtersOpen) {
		return null
	}
	if (!data) {
		return null
	}
	return (
		<div className="fixed inset-0 z-50 grid place-items-center bg-black/40 backdrop-blur-sm">
			<div className="relative w-[90vw] max-w-5xl h-[90vh] overflow-auto rounded-2xl bg-white shadow-lg">
				<div className={confirmOpen ? 'blur-sm pointer-events-none' : ''}>
					<div className="relative px-6 py-4">
						<h2 className="text-xl font-semibold text-center">{t('title')}</h2>
						<button
							aria-label="Close"
							className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl leading-none"
							onClick={() => {
								discardNewFiltersData()
								onClose()
							}}
						>
							×
						</button>
					</div>
					<div className="mx-6 border-t" />
					<div className="px-6 py-4 space-y-8">
						{data.filterItems.map((group, idx) => {
							const entry = (newFilters ?? []).find(
								filter => filter.id === group.id
							)
							const selected = new Set(entry?.optionsIds ?? [])
							return (
								<section
									key={group.id}
									className={
										idx !== 0
											? `pt-6 pb-6 mb-0 border-t ${idx === data.filterItems.length - 1 ? 'border-b' : ''}`
											: ''
									}
								>
									<h3 className="text-base font-medium mb-3">{group.name}</h3>
									<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-3 gap-x-6">
										{group.options.map(opt => {
											const checked = selected.has(opt.id)
											return (
												<label
													key={opt.id}
													className="inline-flex items-start gap-2"
												>
													<input
														type="checkbox"
														className="mt-0.5"
														checked={checked}
														onChange={e => {
															const next = new Set(selected)
															e.target.checked
																? next.add(opt.id)
																: next.delete(opt.id)
															setGroupSelection(group.id, Array.from(next))
														}}
													/>
													<span className="text-sm">{opt.name}</span>
												</label>
											)
										})}
									</div>
								</section>
							)
						})}

						<div className="flex justify-center">
							<button
								className="rounded-xl bg-[#ff5f00] mt-5 px-12 py-3 text-white"
								onClick={() => setConfirmOpen(true)}
							>
								{t('apply')}
							</button>
						</div>
					</div>
				</div>
				{confirmOpen && (
					<div className="absolute inset-0 z-10 flex items-center justify-center">
						<div className="w-full rounded-xl bg-white shadow-lg">
							<div className="px-5 py-8 flex flex-col items-center text-center">
								<p className="mb-6 text-lg font-medium">
									{t('confirmMessage')}
								</p>
								<div className="flex gap-4">
									<button
										className="rounded-xl border px-12 py-3"
										onClick={() => setConfirmOpen(false)}
									>
										{t('back')}
									</button>
									<button
										className="rounded-xl bg-[#ff5f00] px-12 py-3 text-white"
										onClick={() => {
											saveNewFiltersData()
											setConfirmOpen(false)
											onClose()
										}}
									>
										{t('confirm')}
									</button>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}
