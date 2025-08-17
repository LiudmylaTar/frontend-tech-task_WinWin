import { useState } from 'react'

import { FilterModal } from '@/components/FilterModal'
import { FilterItem } from '@/shared/api/types/Filter'
import filterData from '@/shared/temp/filterData.json'

export const App = () => {
	const [isOpen, setIsOpen] = useState(false)

	const filterItems: FilterItem[] = filterData.filterItems
	return (
		<section className="w-full h-dvh flex flex-col items-center justify-center gap-6">
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<h1 className="text-6xl text-gray-600 mb-12">
				Please select your filter parameters
			</h1>
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<button
				onClick={() => setIsOpen(true)}
				className="py-[26px] px-[70px] rounded-xl bg-orange-500 text-white text-lg shadow-md hover:bg-orange-600 transition"
			>
				Open Filter
			</button>
			<FilterModal
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				filterItems={filterItems}
			/>
		</section>
	)
}
