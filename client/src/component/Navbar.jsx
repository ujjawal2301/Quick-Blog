import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

export default function Navbar() {
    const {
        navigate,
        adminToken,
        userToken,
        user,
        setAdminToken,
        setUserToken,
        setUser,
        axios
    } = useAppContext();

    const handleLogout = () => {
        if (adminToken) {
            localStorage.removeItem('adminToken');
            setAdminToken(null);
        }

        if (userToken) {
            localStorage.removeItem('userToken');
            localStorage.removeItem('user');
            setUserToken(null);
            setUser(null);
        }

        delete axios.defaults.headers.common['Authorization'];
        navigate('/');
    };

    const primaryButton = "flex items-center justify-center gap-2 bg-primary text-white px-5 sm:px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-all cursor-pointer";

    const secondaryButton = "px-5 sm:px-6 py-2.5 rounded-lg text-sm font-medium text-gray-600 border border-gray-300 hover:border-primary hover:text-primary transition-all cursor-pointer";

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto flex justify-between items-center h-[76px] px-5 sm:px-8">

                <img
                    src={assets.logo}
                    onClick={() => navigate('/')}
                    alt="QuickBlog"
                    className="w-32 sm:w-40 cursor-pointer"
                />

                <div className="flex items-center gap-2 sm:gap-4">

                    {/* Guest Navigation */}
                    {!adminToken && !userToken && (
                        <>
                            <button
                                onClick={() => navigate('/login')}
                                className="text-sm font-medium text-gray-600 hover:text-primary transition cursor-pointer"
                            >
                                Login
                            </button>

                            <button
                                onClick={() => navigate('/register')}
                                className={primaryButton}
                            >
                                Get Started
                            </button>

                            <button
                                onClick={() => navigate('/admin')}
                                className={`hidden sm:block ${secondaryButton}`}
                            >
                                Admin
                            </button>
                        </>
                    )}

                    {/* User Navigation */}
                    {userToken && (
                        <>
                            <span className="hidden sm:block text-sm text-gray-500 mr-2">
                                Welcome, <span className="font-semibold text-gray-800">{user?.name}</span>
                            </span>

                            <button
                                onClick={() => navigate('/user')}
                                className={primaryButton}
                            >
                                Dashboard
                            </button>

                            <button
                                onClick={handleLogout}
                                className={secondaryButton}
                            >
                                Logout
                            </button>
                        </>
                    )}

                    {/* Admin Navigation */}
                    {adminToken && (
                        <>
                            <button
                                onClick={() => navigate('/admin')}
                                className={primaryButton}
                            >
                                Dashboard
                            </button>

                            <button
                                onClick={handleLogout}
                                className={secondaryButton}
                            >
                                Logout
                            </button>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
}