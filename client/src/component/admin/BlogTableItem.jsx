import toast from "react-hot-toast";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";

export default function BlogTableItem({ blog, fetchBlogs, index }) {
    const { title, createdAt, author } = blog;
    const BlogDate = new Date(createdAt);
    const { axios } = useAppContext();

    const deleteBlog = async () => {
        const confirmDelete = window.confirm("Are you sure you want to delete this blog?");
        if (!confirmDelete) return;

        try {
            const { data } = await axios.post("/api/blog/delete", {
                id: blog._id
            });

            if (data.success) {
                toast.success(data.message);
                await fetchBlogs();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    const togglePublish = async () => {
        try {
            const { data } = await axios.post("/api/blog/toggle-publish", {
                id: blog._id
            });

            if (data.success) {
                toast.success(data.message);
                await fetchBlogs();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    return (
        <tr className="border-t border-gray-100 hover:bg-gray-50/70 transition-colors">

            <td className="px-4 py-4 text-gray-500">
                {index}
            </td>

            <td className="px-4 py-4 min-w-48 font-medium text-gray-700">
                {title}
            </td>

            <td className="px-4 py-4">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    blog.isPublished
                        ? "bg-green-50 text-green-600"
                        : "bg-orange-50 text-orange-600"
                }`}>
                    {blog.isPublished ? "Published" : "Draft"}
                </span>
            </td>

            <td className="px-4 py-4 whitespace-nowrap text-gray-500">
                {BlogDate.toDateString()}
            </td>

            <td className="px-4 py-4 whitespace-nowrap text-gray-600">
                {author?.name || "QuickBlog Admin"}
            </td>

            <td className="px-4 py-4">
                <div className="flex items-center gap-3">

                    <button
                        onClick={togglePublish}
                        className="border border-gray-200 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap hover:border-primary hover:text-primary transition cursor-pointer"
                    >
                        {blog.isPublished ? "Unpublish" : "Publish"}
                    </button>

                    <button
                        onClick={deleteBlog}
                        className="p-1.5 hover:bg-red-50 rounded-md transition cursor-pointer"
                        aria-label="Delete blog"
                    >
                        <img
                            src={assets.cross_icon}
                            className="w-4 h-4"
                            alt=""
                        />
                    </button>

                </div>
            </td>

        </tr>
    );
}