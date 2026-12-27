import { assets } from '../../assets/assets';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../component/user/Sidebar';
import { useAppContext } from '../../context/AppContext';

export default function Layout() {
    const { axios, setUserToken, setUser, navigate } = useAppContext();

    const logout = () => {
        localStorage.removeItem('userToken');
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];
        setUserToken(null);
        setUser(null);
        navigate('/');
    };

    return (
        <div className="h-screen overflow-hidden bg-blue-50/50">
            <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-[70px] px-4 sm:px-12 bg-white border-b border-gray-200 shadow-sm">
                <img
                    src={assets.logo}
                    alt="QuickBlog"
                    className="w-32 sm:w-40 cursor-pointer"
                    onClick={() => navigate('/')}
                />
                <button
                    onClick={logout}
                    className="text-sm px-8 py-2 bg-primary text-white rounded-full cursor-pointer"
                >
                    Logout
                </button>
            </header>

            <div className="flex h-full pt-[70px]">
                <Sidebar />
                <main className="flex-1 min-w-0 h-full overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}