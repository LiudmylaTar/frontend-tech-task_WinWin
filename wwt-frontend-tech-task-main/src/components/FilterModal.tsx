import { FilterItem } from '@/shared/api/types/Filter'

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
	if (!isOpen) return null

	return (
		<div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
			<div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 relative">
				{/* Close btn */}
				<button
					onClick={onClose}
					className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
				>
					✕
				</button>

				<h2 className="text-2xl font-semibold mb-6">Filters</h2>

				<div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
					{filterItems.map(filter => (
						<div key={filter.id}>
							<h3 className="font-medium text-lg mb-2">{filter.name}</h3>
							<div className="space-y-1">
								{'options' in filter &&
									filter.options.map(opt => (
										<div
											key={opt.id}
											className="flex items-start gap-2"
										>
											<input
												type="checkbox"
												className="mt-1"
											/>
											<div>
												<p className="text-gray-800">{opt.name}</p>
												{opt.description && (
													<p className="text-sm text-gray-500">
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

				{/* Footer */}
				<div className="flex justify-end gap-4 mt-6">
					<button
						onClick={onClose}
						className="px-6 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
					>
						Cancel
					</button>
					<button className="px-6 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600">
						Apply
					</button>
				</div>
			</div>
		</div>
	)
}
