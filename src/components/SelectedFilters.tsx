import React from 'react'

type CategoryLabels = Record<string, { name: string }>
type OptionLabels = Record<
	string, // categoryId
	Record<string, { name: string }> // optionId
>

type SelectedFiltersProps = {
	filters: Record<string, string[]>
	labels: CategoryLabels
	optionLabels?: OptionLabels
}

export const SelectedFilters: React.FC<SelectedFiltersProps> = ({
	filters,
	labels,
	optionLabels = {}
}) => {
	const entries = Object.entries(filters)
	if (entries.length === 0) {
		return null
	}

	return (
		<div className="mt-6 bg-gray-100 p-4 rounded w-[480px]">
			{/* eslint-disable-next-line i18next/no-literal-string */}
			<h3 className="text-xl font-semibold mb-3">Selected filters</h3>
			<ul className="space-y-3">
				{entries.map(([categoryId, values]) => (
					<li
						key={categoryId}
						className="bg-white rounded-lg p-3 shadow-sm"
					>
						<p className="font-medium text-gray-800">
							{labels[categoryId]?.name ?? categoryId}
						</p>

						{values.length > 0 && (
							<ul className="mt-1 list-disc list-inside text-gray-700">
								{values.map(valId => (
									<li key={valId}>
										{optionLabels[categoryId]?.[valId]?.name ?? valId}
									</li>
								))}
							</ul>
						)}
					</li>
				))}
			</ul>
		</div>
	)
}
