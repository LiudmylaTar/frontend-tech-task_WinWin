import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FilterItem } from '@/shared/api/types/Filter'
import { useFilterStore } from '@/store/useFilterStore'

import { ConfirmationDialog } from './ConfirmationDialog'

interface FilterModalProps {
	isOpen: boolean
	onClose: () => void
	filterItems: FilterItem[]
}

export const FilterModal = ({
	isOpen,
	onClose,
	filterItems
}: FilterModalProps) => {
	const [isConfirmOpen, setIsConfirmOpen] = useState(false)
	const { t } = useTranslation()
	const { filters: savedFilters, setFilters } = useFilterStore()
	const [localFilters, setLocalFilters] = useState(savedFilters)

	useEffect(() => {
		if (isOpen) {
			setLocalFilters(savedFilters)
		}
	}, [isOpen, savedFilters])

	if (!isOpen) {
		return null
	}

	const toggleOption = (filterId: string, optionId: string) => {
		setLocalFilters(prev => {
			const current = prev[filterId] || []
			const exists = current.includes(optionId)
			return {
				...prev,
				[filterId]: exists
					? current.filter(id => id !== optionId)
					: [...current, optionId]
			}
		})
	}

	return (
		<>
			<div className="fixed inset-0 bg-gray-700/40  flex items-center justify-center z-50">
				<div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl p-6 relative">
					<button
						onClick={onClose}
						className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
					>
						{t('closeButton', { ns: 'filter' })}
					</button>
					{/* eslint-disable-next-line i18next/no-literal-string */}
					<h2 className="text-2xl font-semibold mb-6 text-center">Filters</h2>

					<div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
						{filterItems.map(filter => (
							<div
								key={filter.id}
								className="border-b border-gray-200 pb-4"
							>
								<h3 className="font-medium text-lg mb-2">{filter.name}</h3>
								<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
									{'options' in filter &&
										filter.options.map(opt => (
											<div
												key={opt.id}
												className="flex items-start gap-2"
											>
												<input
													type="checkbox"
													checked={
														localFilters[filter.id]?.includes(opt.id) || false
													}
													onChange={() => toggleOption(filter.id, opt.id)}
													className="mt-1"
												/>
												<div>
													<p className="text-gray-800">{opt.name}</p>
													{opt.description && (
														<p className="text-sm text-gray-400">
															{opt.description}
														</p>
													)}
												</div>
											</div>
										))}
								</div>
							</div>
						))}
					</div>

					<div className="flex justify-between items-center mt-6">
						<button
							onClick={() => setIsConfirmOpen(true)}
							className="px-6 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600"
						>
							{t('applyButton', { ns: 'filter' })}
						</button>
						<button
							onClick={() => {
								setLocalFilters({})
								setFilters({})
							}}
							className="text-red-600 underline hover:text-red-700"
						>
							{t('clearButton', { ns: 'filter' })}
						</button>
					</div>
				</div>
			</div>
			<ConfirmationDialog
				isOpen={isConfirmOpen}
				onClose={() => setIsConfirmOpen(false)}
				onConfirm={() => {
					setFilters(localFilters)
					setIsConfirmOpen(false)
					onClose()
				}}
			/>
		</>
	)
}
