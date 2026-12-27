
import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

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
        setMenuOpen(false);
        navigate('/');
    };

    const primaryButton = "flex items-center justify-center gap-2 bg-primary text-white px-5 sm:px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-all cursor-pointer";

    const secondaryButton = "px-5 sm:px-6 py-2.5 rounded-lg text-sm font-medium text-gray-600 border border-gray-300 hover:border-primary hover:text-primary transition-all cursor-pointer";

    const goTo = (path) => {
        navigate(path);
        setMenuOpen(false);
    };

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto flex justify-between items-center h-[76px] px-5 sm:px-8">

                {/* Logo */}
                <img
                    src={assets.logo}
                    onClick={() => goTo('/')}
                    alt="QuickBlog"
                    className="w-32 sm:w-40 cursor-pointer"
                />

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-4">

                    {!adminToken && !userToken && (
                        <>
                            <button
                                onClick={() => goTo('/login')}
                                className="text-sm font-medium text-gray-600 hover:text-primary cursor-pointer"
                            >
                                Login
                            </button>

                            <button
                                onClick={() => goTo('/register')}
                                className={primaryButton}
                            >
                                Get Started
                            </button>

                            <button
                                onClick={() => goTo('/admin')}
                                className={secondaryButton}
                            >
                                Admin
                            </button>
                        </>
                    )}

                    {userToken && (
                        <>
                            <span className="text-sm text-gray-500 mr-2">
                                Welcome, <span className="font-semibold text-gray-800">{user?.name}</span>
                            </span>

                            <button
                                onClick={() => goTo('/user')}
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

                    {adminToken && (
                        <>
                            <button
                                onClick={() => goTo('/admin')}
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

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 rounded-lg hover:bg-gray-100 transition cursor-pointer"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    <span className={`w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            <div
                className={`md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${menuOpen
                        ? "max-h-96 opacity-100 visible translate-y-0"
                        : "max-h-0 opacity-0 invisible -translate-y-2"
                    }`}
            >
                <div className="flex flex-col gap-3 px-5 py-5">

                    {userToken && (
                        <>
                            <p className="text-sm text-gray-500 pb-2 border-b border-gray-100">
                                Welcome, <span className="font-semibold text-gray-800">{user?.name}</span>
                            </p>

                            <button
                                onClick={() => goTo('/user')}
                                className={`${primaryButton} w-full`}
                            >
                                Dashboard
                            </button>
                        </>
                    )}

                    {adminToken && (
                        <button
                            onClick={() => goTo('/admin')}
                            className={`${primaryButton} w-full`}
                        >
                            Dashboard
                        </button>
                    )}

                    {!adminToken && !userToken && (
                        <>
                            <button
                                onClick={() => goTo('/login')}
                                className={`${secondaryButton} w-full`}
                            >
                                Login
                            </button>

                            <button
                                onClick={() => goTo('/register')}
                                className={`${primaryButton} w-full`}
                            >
                                Get Started
                            </button>

                            <button
                                onClick={() => goTo('/admin')}
                                className={`${secondaryButton} w-full`}
                            >
                                Admin Login
                            </button>
                        </>
                    )}

                    {(userToken || adminToken) && (
                        <button
                            onClick={handleLogout}
                            className={`${secondaryButton} w-full`}
                        >
                            Logout
                        </button>
                    )}

                </div>
            </div>
        </nav>
    );
}
