import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-gray-800 shadow-lg border-b border-gray-700">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <div className="flex space-x-7">
                        <div>
                            <Link to="/" className="flex items-center gap-2 px-2">
                                <span className="font-bold text-green-500 text-xl">لیست کارها</span>
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-gray-100">
                        {user ? (
                            <button
                                onClick={handleLogout}
                                className="py-2 px-4 font-medium text-red-400 border border-red-400 rounded hover:bg-red-500 hover:text-white transition duration-300"
                            >
                                خروج
                            </button>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="py-2 px-4 font-medium text-gray-300 hover:text-white transition duration-300"
                                >
                                    ورود
                                </Link>
                                <Link
                                    to="/register"
                                    className="py-2 px-4 font-medium text-white bg-green-600 rounded hover:bg-green-500 transition duration-300 shadow-md"
                                >
                                    ثبت نام
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
