import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import BlogTableItem from "../../component/admin/BlogTableItem";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

export default function Dashboard() {
    const [dashboardData, setDashboardData] = useState({
        blogs: 0,
        publishedBlogs: 0,
        drafts: 0,
        recentBlogs: []
    });

    const [loading, setLoading] = useState(true);
    const { axios } = useAppContext();

    const fetchDashboard = async () => {
        try {
            const { data } = await axios.get("/api/admin/dashboard");

            if (data.success) {
                setDashboardData(data.dashboardData);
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
        fetchDashboard();
    }, []);

    const stats = [
        {
            icon: assets.dashboard_icon_1,
            label: "Total Blogs",
            value: dashboardData.blogs
        },
        {
            icon: assets.dashboard_icon_2,
            label: "Published Blogs",
            value: dashboardData.publishedBlogs
        },
        {
            icon: assets.dashboard_icon_3,
            label: "Drafts",
            value: dashboardData.drafts
        }
    ];

    return (
        <div className="w-full min-w-0 max-w-full min-h-full p-3 sm:p-5 md:p-8 lg:p-10 bg-blue-50/50 overflow-x-hidden">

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

            {/* Latest Blogs */}
            <div className="mt-6 sm:mt-8">

                <div className="flex items-center gap-2 sm:gap-3 mb-4 text-gray-600">
                    <img
                        src={assets.dashboard_icon_4}
                        alt=""
                        className="w-7 sm:w-8"
                    />
                    <p className="text-base sm:text-lg font-medium">
                        Latest Blogs
                    </p>
                </div>

                <div className="relative w-full min-w-0 max-w-5xl overflow-x-auto shadow-sm rounded-lg bg-white border border-gray-100">

                    <table className="w-full min-w-[760px] text-sm text-gray-500">

                        <thead className="text-xs text-gray-600 text-left uppercase bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 sm:py-4 w-12">#</th>
                                <th className="px-4 py-3 sm:py-4">Blog Title</th>
                                <th className="px-4 py-3 sm:py-4">Status</th>
                                <th className="px-4 py-3 sm:py-4">Date</th>
                                <th className="px-4 py-3 sm:py-4">User</th>
                                <th className="px-4 py-3 sm:py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-8">
                                        Loading blogs...
                                    </td>
                                </tr>
                            ) : dashboardData.recentBlogs.length > 0 ? (
                                dashboardData.recentBlogs.map((blog, index) => (
                                    <BlogTableItem
                                        key={blog._id}
                                        blog={blog}
                                        fetchBlogs={fetchDashboard}
                                        index={index + 1}
                                    />
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-10">
                                        No blogs available.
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