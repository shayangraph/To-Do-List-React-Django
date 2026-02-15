import { format } from 'date-fns';

const TaskItem = ({ task, onEdit, onDelete, onToggle }) => {
    return (
        <div className={`shadow-lg rounded-xl overflow-hidden border border-gray-700 transition-all duration-300 hover:shadow-xl hover:border-gray-600 ${task.completed ? 'bg-gray-800 opacity-75' : 'bg-gray-800'}`}>
            <div className="p-6">
                <div className="flex items-start justify-between">
                    <div className="flex-1 ml-4">
                        <h3 className={`text-lg font-bold mb-2 ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                            {task.title}
                        </h3>
                        <p className={`text-sm mb-4 line-clamp-2 ${task.completed ? 'text-gray-600' : 'text-gray-300'}`}>
                            {task.description}
                        </p>
                        {task.due_date && (
                            <div className="flex items-center text-xs text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>{format(new Date(task.due_date), 'yyyy/MM/dd HH:mm')}</span>
                            </div>
                        )}
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => onToggle(task)}
                            className="form-checkbox h-6 w-6 text-green-600 rounded border-gray-600 bg-gray-700 focus:ring-green-500 cursor-pointer"
                        />
                    </div>
                </div>
            </div>
            <div className="bg-gray-700/50 px-6 py-3 border-t border-gray-700 flex justify-end gap-6">
                <button
                    onClick={() => onEdit(task)}
                    className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                >
                    <span>ویرایش</span>
                </button>
                <button
                    onClick={() => onDelete(task.id)}
                    className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors flex items-center gap-1"
                >
                    <span>حذف</span>
                </button>
            </div>
        </div>
    );
};

export default TaskItem;
