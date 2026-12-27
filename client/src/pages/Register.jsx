import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function Register() {
    const { axios, setUserToken, setUser, navigate } = useAppContext();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const { data } = await axios.post("/api/user/register", {
                name,
                email,
                password
            });

            if (data.success) {
                setUserToken(data.token);
                setUser(data.user);

                localStorage.setItem("userToken", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                axios.defaults.headers.common["Authorization"] = data.token;

                toast.success("Account created successfully!");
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
                            Create Account
                        </h1>
                        <p className="text-sm sm:text-base text-gray-500 mt-2">
                            Join QuickBlog and share your stories
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="w-full text-gray-700 space-y-5">

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                placeholder="Your name"
                                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition"
                            />
                        </div>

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
                                minLength={8}
                                placeholder="Create a password"
                                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition"
                            />
                            <p className="text-xs text-gray-400">
                                Password must be at least 8 characters.
                            </p>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 font-medium bg-primary text-white rounded-lg cursor-pointer hover:bg-primary/90 transition-all"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="text-sm text-center text-gray-500 mt-6">
                        Already have an account?{" "}
                        <Link to="/login" className="text-primary font-semibold hover:underline">
                            Login
                        </Link>
                    </p>

                </div>
            </main>

            <Footer />
        </div>
    );
}