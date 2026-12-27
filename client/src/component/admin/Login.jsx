import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";

export default function Login() {
    const navigate = useNavigate();

    const { axios, setAdminToken } = useAppContext();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const { data } = await axios.post('/api/admin/login', {
                email,
                password
            });

            if (data.success) {
                setAdminToken(data.token);
                localStorage.setItem('adminToken', data.token);
                axios.defaults.headers.common['Authorization'] = data.token;

                navigate('/admin');
            } else {
                toast.error(data.message);
            }

        } catch (error) {

            toast.error(error.message);
        }
    };


    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 flex items-center justify-center px-4 py-10 sm:py-14 bg-gray-50">
                <div className="w-full max-w-md bg-white p-6 sm:p-8 md:p-10 border border-gray-200 shadow-lg shadow-primary/10 rounded-2xl">

                    <div className="text-center mb-8">
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                            Admin Login
                        </h1>
                        <p className="text-sm sm:text-base text-gray-500 mt-2">
                            Enter your credentials to access the admin panel
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="w-full text-gray-700 space-y-5">

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium">Email</label>
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                name="email"
                                value={email}
                                type="email"
                                required
                                placeholder="Your email"
                                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium">Password</label>
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                name="password"
                                value={password}
                                type="password"
                                required
                                placeholder="Your password"
                                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 font-medium bg-primary text-white rounded-lg cursor-pointer hover:bg-primary/90 transition-all"
                        >
                            Login as Admin
                        </button>

                    </form>

                </div>
            </main>

            <Footer />
        </div>

    );
}    
