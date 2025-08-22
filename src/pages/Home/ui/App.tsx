import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FilterWindow } from '@components/FilterWindow'

export const App = () => {
	const { t } = useTranslation('filter')
	const [filtersOpen, setFiltersOpen] = useState(false)
	return (
		<section className="w-full h-dvh flex flex-col items-center justify-center">
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<h1 className="text-6xl text-gray-600 mb-12">
				WinWinTravel frontend test task
			</h1>
			<button
				className="rounded-xl bg-[#ff5f00] px-12 py-3 text-white"
				onClick={() => setFiltersOpen(true)}
			>
				{t('open')}
			</button>
			{filtersOpen && (
				<FilterWindow
					filtersOpen={filtersOpen}
					onClose={() => setFiltersOpen(false)}
				/>
			)}
		</section>
	)
}
