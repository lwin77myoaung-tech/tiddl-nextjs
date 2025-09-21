'use client';

interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    message: string;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ isOpen, onClose, onConfirm, message }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50" role="dialog" aria-modal="true" aria-labelledby="confirm-dialog-title">
            <div className="bg-slate-800 rounded-lg shadow-lg p-6 w-full max-w-md text-slate-200" role="document">
                <p id="confirm-dialog-title" className="text-center mb-6 text-lg">{message}</p>
                <div className="flex justify-end space-x-4">
                    <button onClick={onClose} className="px-6 py-2 rounded-md font-semibold text-white transition-all duration-200 ease-in-out bg-slate-600 hover:bg-slate-700">No</button>
                    <button onClick={onConfirm} className="px-6 py-2 rounded-md font-semibold text-white transition-all duration-200 ease-in-out bg-blue-500 hover:bg-blue-600">Yes</button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
