import { useState, useEffect } from 'react';

const TaskForm = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsAnimating(true);
        } else {
            setTimeout(() => setIsAnimating(false), 200); // Wait for transition
        }
    }, [isOpen]);

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title);
            setDescription(initialData.description || '');
            const date = initialData.due_date ? new Date(initialData.due_date).toISOString().slice(0, 16) : '';
            setDueDate(date);
        } else {
            setTitle('');
            setDescription('');
            setDueDate('');
        }
    }, [initialData, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ title, description, due_date: dueDate || null });
        onClose();
    };

    if (!isOpen && !isAnimating) return null;

    return (
        <div className={`fixed inset-0 z-50 overflow-y-auto ${!isOpen ? 'pointer-events-none' : ''}`} aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                {/* Background overlay */}
                <div
                    className={`fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity duration-300 ease-out ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                    aria-hidden="true"
                    onClick={onClose}
                ></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                {/* Modal Panel */}
                <div className={`relative inline-block align-bottom bg-gray-800 rounded-lg text-right overflow-hidden shadow-xl transform transition-all duration-300 ease-out sm:my-8 sm:align-middle sm:max-w-lg w-full border border-gray-700 ${isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'}`}>
                    <div className="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                        <div className="w-full">
                            <h3 className="text-xl leading-6 font-bold text-white mb-4 text-center sm:text-right" id="modal-title">
                                {initialData ? 'ویرایش کار' : 'افزودن کار جدید'}
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-400 mb-1">
                                        عنوان
                                    </label>
                                    <input
                                        type="text"
                                        name="title"
                                        id="title"
                                        required
                                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-600 bg-gray-700 rounded-md text-white px-3 py-2 transition duration-200"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="عنوان کار را وارد کنید"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-400 mb-1">
                                        توضیحات
                                    </label>
                                    <textarea
                                        name="description"
                                        id="description"
                                        rows="3"
                                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-600 bg-gray-700 rounded-md text-white px-3 py-2 transition duration-200"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="توضیحات تکمیلی (اختیاری)"
                                    ></textarea>
                                </div>
                                <div>
                                    <label htmlFor="due_date" className="block text-sm font-medium text-gray-400 mb-1">
                                        سررسید
                                    </label>
                                    <input
                                        type="datetime-local"
                                        name="due_date"
                                        id="due_date"
                                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-600 bg-gray-700 rounded-md text-white px-3 py-2 placeholder-gray-500 transition duration-200"
                                        value={dueDate}
                                        onChange={(e) => setDueDate(e.target.value)}
                                    />
                                </div>
                                <div className="bg-gray-700/50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse -mx-6 -mb-4 mt-6">
                                    <button
                                        type="submit"
                                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm transition duration-200 transform hover:scale-105 active:scale-95"
                                    >
                                        {initialData ? 'ذخیره تغییرات' : 'افزودن'}
                                    </button>
                                    <button
                                        type="button"
                                        className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-600 shadow-sm px-4 py-2 bg-gray-800 text-base font-medium text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition duration-200"
                                        onClick={onClose}
                                    >
                                        انصراف
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskForm;
