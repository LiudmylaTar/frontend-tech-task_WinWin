import { useTranslation } from 'react-i18next'

interface ConfirmationDialogProps {
	isOpen: boolean
	onClose: () => void
	onConfirm: () => void
}
export const ConfirmationDialog = ({
	isOpen,
	onClose,
	onConfirm
}: ConfirmationDialogProps) => {
	const { t } = useTranslation()

	if (!isOpen) {
		return null
	}

	return (
		<div className="fixed inset-0 bg-gray-700/40 flex justify-center items-start z-50">
			<div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl py-8 px-6 relative mt-[30vh]">
				<button
					onClick={onClose}
					className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
				>
					{t('closeButton', { ns: 'filter' })}
				</button>
				{/* eslint-disable-next-line i18next/no-literal-string */}
				<h2 className="text-xl font-semibold text-center mb-6">
					Do you want to apply new filter?
				</h2>
				<div className="flex justify-center gap-32">
					<button
						onClick={onClose}
						className="px-6 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
					>
						{t('oldFilterButton', { ns: 'filter' })}
					</button>
					<button
						onClick={() => {
							onConfirm()
							onClose()
						}}
						className="px-6 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600"
					>
						{t('newFilterButton', { ns: 'filter' })}
					</button>
				</div>
			</div>
		</div>
	)
}
