import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FilterModal } from '@/components/FilterModal'
import { SelectedFilters } from '@/components/SelectedFilters'
import { FilterItem } from '@/shared/api/types/Filter'
import filterDataJson from '@/shared/temp/filterData.json'
import { useFilterStore } from '@/store/useFilterStore'

export const App = () => {
	const { t } = useTranslation()

	const [isOpen, setIsOpen] = useState(false)
	const filterData = filterDataJson as { filterItems: FilterItem[] }
	const filterItems: FilterItem[] = filterData.filterItems
	const filters = useFilterStore(state => state.filters)

	const { categoryLabels, optionLabels } = useMemo(() => {
		const categoryLabels: Record<
			string,
			{ name: string; description?: string }
		> = {}
		const optionLabels: Record<string, Record<string, { name: string }>> = {}

		for (const item of filterItems) {
			categoryLabels[item.id] = { name: item.name }
			optionLabels[item.id] = {}
			for (const opt of item.options ?? []) {
				optionLabels[item.id][opt.id] = { name: opt.name }
			}
		}
		return { categoryLabels, optionLabels }
	}, [filterItems])

	return (
		<section className="w-full h-dvh flex flex-col items-center justify-center gap-6">
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<h1 className="text-6xl text-gray-600 mb-12">
				Please select your filter parameters
			</h1>

			<button
				onClick={() => setIsOpen(true)}
				className="py-[26px] px-[70px] rounded-xl bg-orange-500 text-white text-lg shadow-md hover:bg-orange-600 transition"
			>
				{t('openButton', { ns: 'filter' })}
			</button>
			<SelectedFilters
				filters={filters}
				labels={categoryLabels}
				optionLabels={optionLabels}
			/>
			<FilterModal
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				filterItems={filterItems}
			/>
		</section>
	)
}
