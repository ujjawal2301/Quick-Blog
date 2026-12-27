import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import UserBlogTableItem from "../../component/user/UserBlogTableItem";
import toast from "react-hot-toast";

export default function Dashboard() {
    const { axios } = useAppContext();

    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMyBlogs = async () => {
        try {
            const { data } = await axios.get("/api/blog/my-blogs");

            if (data.success) {
                setBlogs(data.blogs);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyBlogs();
    }, []);

    const totalBlogs = blogs.length;
    const publishedBlogs = blogs.filter(blog => blog.isPublished).length;
    const drafts = blogs.filter(blog => !blog.isPublished).length;

    return (
        <div className="flex-1 p-4 md:p-10 bg-blue-50/50 overflow-y-auto">
            <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-4 bg-white p-4 min-w-58 rounded shadow">
                    <img src={assets.dashboard_icon_1} alt="" />
                    <div>
                        <p className="text-xl font-semibold text-gray-600">{totalBlogs}</p>
                        <p className="text-gray-400 font-light">Total Blogs</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 bg-white p-4 min-w-58 rounded shadow">
                    <img src={assets.dashboard_icon_2} alt="" />
                    <div>
                        <p className="text-xl font-semibold text-gray-600">{publishedBlogs}</p>
                        <p className="text-gray-400 font-light">Published Blogs</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 bg-white p-4 min-w-58 rounded shadow">
                    <img src={assets.dashboard_icon_3} alt="" />
                    <div>
                        <p className="text-xl font-semibold text-gray-600">{drafts}</p>
                        <p className="text-gray-400 font-light">Drafts</p>
                    </div>
                </div>
            </div>

            <div>
                <div className="flex items-center gap-3 m-4 mt-6 text-gray-600">
                    <img src={assets.dashboard_icon_4} alt="" />
                    <p>My Recent Blogs</p>
                </div>

                <div className="relative max-w-5xl overflow-x-auto shadow rounded-lg bg-white">
                    <table className="w-full text-sm text-gray-500">
                        <thead className="text-xs text-gray-600 text-left uppercase">
                            <tr>
                                <th className="px-4 py-4">#</th>
                                <th className="px-4 py-4">Blog Title</th>
                                <th className="px-4 py-4">Status</th>
                                <th className="px-4 py-4">Date</th>
                                <th className="px-4 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-10">Loading your blogs...</td>
                                </tr>
                            ) : blogs.length > 0 ? (
                                blogs.map((blog, index) => (
                                    <UserBlogTableItem
                                        key={blog._id}
                                        blog={blog}
                                        index={index + 1}
                                        fetchBlogs={fetchMyBlogs}
                                    />
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="text-center py-10">
                                        You haven't created any blogs yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}