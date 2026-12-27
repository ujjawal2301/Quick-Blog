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

    const stats = [
        { icon: assets.dashboard_icon_1, label: "Total Blogs", value: totalBlogs },
        { icon: assets.dashboard_icon_2, label: "Published Blogs", value: publishedBlogs },
        { icon: assets.dashboard_icon_3, label: "Drafts", value: drafts }
    ];

    return (
        <div className="min-h-full p-3 sm:p-5 md:p-8 lg:p-10 bg-blue-50/50">

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">

                {stats.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-3 sm:gap-4 bg-white p-3 sm:p-4 rounded-lg shadow-sm border border-gray-100"
                    >
                        <div className="shrink-0 bg-indigo-50 rounded-xl p-3">
                            <img
                                src={item.icon}
                                alt=""
                                className="w-9 h-9 sm:w-11 sm:h-11 object-contain"
                            />
                        </div>

                        <div className="min-w-0">
                            <p className="text-lg sm:text-xl font-semibold text-gray-700">
                                {item.value}
                            </p>
                            <p className="text-sm sm:text-base text-gray-400">
                                {item.label}
                            </p>
                        </div>
                    </div>
                ))}

            </div>

            {/* Recent Blogs */}
            <div className="mt-6 sm:mt-8">

                <div className="flex items-center gap-2 sm:gap-3 mb-4 text-gray-600">
                    <img
                        src={assets.dashboard_icon_4}
                        alt=""
                        className="w-7 sm:w-8"
                    />
                    <p className="text-base sm:text-lg font-medium">
                        My Recent Blogs
                    </p>
                </div>

                {/* Table */}
                <div className="relative w-full max-w-5xl overflow-x-auto shadow-sm rounded-lg bg-white border border-gray-100">

                    <table className="w-full min-w-[620px] text-sm text-gray-500">

                        <thead className="text-xs text-gray-600 text-left uppercase bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 sm:py-4 w-12">#</th>
                                <th className="px-4 py-3 sm:py-4">Blog Title</th>
                                <th className="px-4 py-3 sm:py-4">Status</th>
                                <th className="px-4 py-3 sm:py-4">Date</th>
                                <th className="px-4 py-3 sm:py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-8">
                                        Loading your blogs...
                                    </td>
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
                                    <td colSpan="5" className="text-center py-10 px-4">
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