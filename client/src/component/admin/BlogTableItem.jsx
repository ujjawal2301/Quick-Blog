import toast from "react-hot-toast";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";

export default function BlogTableItem({ blog, fetchBlogs, index }) {
    const { title, createdAt, author } = blog;
    console.log(blog);
    const BlogDate = new Date(createdAt);
    const { axios } = useAppContext();

    const deleteBlog = async () => {
        const confirm = window.confirm('Are you sure you want to delete this blog?')
        if (!confirm) return;
        try {
            const { data } = await axios.post(`/api/blog/delete`, { id: blog._id })
            if (data.success) {
                toast.success(data.message)
                await fetchBlogs()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const togglePublish = async () => {
        try {
            const { data } = await axios.post(`/api/blog/toggle-publish`, { id: blog._id })
            if (data.success) {
                toast.success(data.message)
                await fetchBlogs()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <tr className="border-y border-gray-200">
            <td className="px-4 py-4">{index}</td>

            <td className="px-4 py-4 min-w-48 font-medium">
                {title}
            </td>

            <td className="px-4 py-4">
                <p className={blog.isPublished ? "text-green-600" : "text-orange-600"}>
                    {blog.isPublished ? "Published" : "Draft"}
                </p>
            </td>

            <td className="px-4 py-4 whitespace-nowrap">
                {BlogDate.toDateString()}
            </td>

            <td className="px-4 py-4 whitespace-nowrap">
                {author?.name || "QuickBlog Admin"}
            </td>

            <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                    <button
                        onClick={togglePublish}
                        className="border px-3 py-1 rounded cursor-pointer whitespace-nowrap hover:bg-gray-50"
                    >
                        {blog.isPublished ? "Unpublish" : "Publish"}
                    </button>

                    <img
                        src={assets.cross_icon}
                        className="w-6 hover:scale-110 transition-all cursor-pointer"
                        alt="Delete blog"
                        onClick={deleteBlog}
                    />
                </div>
            </td>
        </tr>
    );
}