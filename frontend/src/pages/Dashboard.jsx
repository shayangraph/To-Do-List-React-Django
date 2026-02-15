import { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all'); // all, pending, completed
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);
    const { logout } = useContext(AuthContext);

    const fetchTasks = async () => {
        try {
            const response = await api.get('tasks/');
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks", error);
            if (error.response && error.response.status === 401) {
                logout();
            }
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleAddTask = () => {
        setCurrentTask(null);
        setIsModalOpen(true);
    };

    const handleEditTask = (task) => {
        setCurrentTask(task);
        setIsModalOpen(true);
    };

    const handleDeleteTask = async (taskId) => {
        if (window.confirm('آیا مطمئن هستید که می‌خواهید این کار را حذف کنید؟')) {
            try {
                await api.delete(`tasks/${taskId}/`);
                setTasks(tasks.filter(t => t.id !== taskId));
            } catch (error) {
                console.error("Error deleting task", error);
            }
        }
    };

    const handleToggleTask = async (task) => {
        try {
            const updatedTask = { ...task, completed: !task.completed };
            await api.put(`tasks/${task.id}/`, updatedTask);
            setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
        } catch (error) {
            console.error("Error updating task", error);
        }
    };

    const handleFormSubmit = async (taskData) => {
        try {
            if (currentTask) {
                const response = await api.put(`tasks/${currentTask.id}/`, { ...currentTask, ...taskData });
                setTasks(tasks.map(t => t.id === currentTask.id ? response.data : t));
            } else {
                const response = await api.post('tasks/', taskData);
                setTasks([...tasks, response.data]);
            }
        } catch (error) {
            console.error("Error saving task", error);
        }
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'pending') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    return (
        <div className="min-h-screen bg-gray-900 font-sans">
            <Navbar />
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-white">کارهای من</h1>
                    <button
                        onClick={handleAddTask}
                        className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded shadow-lg transition duration-300 flex items-center gap-2"
                    >
                        <span>افزودن کار جدید</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>

                <div className="mb-6 flex space-x-2 space-x-reverse bg-gray-800 p-1 rounded-lg w-max shadow-md">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-md transition-colors duration-200 ${filter === 'all' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
                    >
                        همه
                    </button>
                    <button
                        onClick={() => setFilter('pending')}
                        className={`px-4 py-2 rounded-md transition-colors duration-200 ${filter === 'pending' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
                    >
                        انجام نشده
                    </button>
                    <button
                        onClick={() => setFilter('completed')}
                        className={`px-4 py-2 rounded-md transition-colors duration-200 ${filter === 'completed' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
                    >
                        انجام شده
                    </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredTasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onEdit={handleEditTask}
                            onDelete={handleDeleteTask}
                            onToggle={handleToggleTask}
                        />
                    ))}
                </div>

                {filteredTasks.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">کاری یافت نشد.</p>
                    </div>
                )}
            </div>

            <TaskForm
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={currentTask}
            />
        </div>
    );
};

export default Dashboard;
