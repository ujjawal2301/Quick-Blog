import { assets } from '../../assets/assets'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../component/admin/Sidebar';
import { useAppContext } from '../../context/AppContext';

export default function Layout() {
    const { axios, setAdminToken, navigate } = useAppContext();

    const logout = () => {
        localStorage.removeItem('adminToken');
        delete axios.defaults.headers.common['Authorization'];

        setAdminToken(null);
        navigate('/');
    }

    return (
        <>
            <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between py-2 h-[70px] px-4 sm:px-12 bg-white border-b border-gray-200 shadow-sm">
                <img
                    src={assets.logo}
                    alt="logo"
                    className="w-32 sm:w-40 cursor-pointer"
                    onClick={() => navigate('/')}
                />

                <button
                    onClick={logout}
                    className="text-sm px-8 py-2 bg-primary text-white rounded-full cursor-pointer"
                >
                    Logout
                </button>
            </div>

            <div className="flex h-screen pt-[70px] overflow-hidden">
                <Sidebar />
                <main className="flex-1 min-w-0 min-h-0 overflow-y-auto overflow-x-hidden">
                    <Outlet />
                </main>
            </div>
        </>
    );
}