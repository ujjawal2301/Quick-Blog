import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function UserLogin() {
    const { axios, setAdminToken, setUserToken, setUser, navigate } = useAppContext();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const { data } = await axios.post("/api/user/login", {
                email,
                password
            });

            if (data.success) {
                localStorage.removeItem("adminToken");
                localStorage.removeItem("token");

                setAdminToken(null);
                setUserToken(data.token);
                setUser(data.user);

                localStorage.setItem("userToken", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                axios.defaults.headers.common["Authorization"] = data.token;

                toast.success("Login successful!");
                navigate("/");
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 flex items-center justify-center px-4 py-10 sm:py-14 bg-gray-50">
                <div className="w-full max-w-md bg-white p-6 sm:p-8 md:p-10 border border-gray-200 shadow-lg shadow-primary/10 rounded-2xl">

                    <div className="text-center mb-8">
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                            Welcome Back
                        </h1>
                        <p className="text-sm sm:text-base text-gray-500 mt-2">
                            Login to continue your QuickBlog journey
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="w-full text-gray-700 space-y-5">

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="Your email"
                                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="Your password"
                                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 font-medium bg-primary text-white rounded-lg cursor-pointer hover:bg-primary/90 transition-all"
                        >
                            Login
                        </button>

                    </form>

                    <p className="text-sm text-center text-gray-500 mt-6">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-primary font-semibold hover:underline">
                            Create Account
                        </Link>
                    </p>

                </div>
            </main>

            <Footer />
        </div>
    );
}