import { useEffect, useState } from "react";
import BlogTableItem from "../../component/admin/BlogTableItem";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

export default function ListBlog() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const { axios } = useAppContext();

    const fetchBlogs = async () => {
        try {
            const { data } = await axios.get("/api/admin/blogs");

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
        fetchBlogs();
    }, []);

    return (
        <div className="w-full min-w-0 max-w-full min-h-full p-3 sm:p-5 md:p-8 lg:p-10 bg-blue-50/50 overflow-x-hidden">

            <div className="mb-5">
                <h1 className="text-lg sm:text-xl font-semibold text-gray-700">
                    All Blogs
                </h1>
                <p className="text-sm text-gray-400 mt-1">
                    Manage and monitor all published blogs and drafts.
                </p>
            </div>

            <div className="relative w-full min-w-0 max-w-5xl overflow-x-auto shadow-sm rounded-lg bg-white border border-gray-100">
                <table className="w-full min-w-[650px] text-sm text-gray-500">

                    <thead className="text-xs text-gray-600 text-left uppercase bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 sm:py-4 w-12">#</th>
                            <th className="px-4 py-3 sm:py-4">Blog Title</th>
                            <th className="px-4 py-3 sm:py-4">Date</th>
                            <th className="px-4 py-3 sm:py-4">Status</th>
                            <th className="px-4 py-3 sm:py-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="5" className="text-center py-8">
                                    Loading blogs...
                                </td>
                            </tr>
                        ) : blogs.length > 0 ? (
                            blogs.map((blog, index) => (
                                <BlogTableItem
                                    key={blog._id}
                                    blog={blog}
                                    fetchBlogs={fetchBlogs}
                                    index={index + 1}
                                />
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center py-10">
                                    No blogs found.
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>
        </div>
    );
}