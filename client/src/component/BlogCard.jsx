import { useNavigate } from "react-router-dom";

export default function BlogCard({ blog }) {
    const { title, description, category, image, _id } = blog;
    const navigate = useNavigate();

    const plainDescription = description
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    return (
        <article
            onClick={() => navigate(`/blog/${_id}`)}
            className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
            {/* Blog Image */}
            <div className="relative overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <span className="absolute top-4 left-4 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-primary text-xs font-medium shadow-sm">
                    {category}
                </span>
            </div>

            {/* Blog Content */}
            <div className="flex flex-col flex-1 p-5">

                <h2 className="text-lg font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                    {title}
                </h2>

                <p className="mt-3 text-sm text-gray-500 leading-6 line-clamp-3">
                    {plainDescription}
                </p>

                <div className="flex items-center justify-between mt-auto pt-5">
                    <span className="text-sm font-medium text-primary">
                        Read Article
                    </span>

                    <span className="text-primary group-hover:translate-x-1 transition-transform">
                        →
                    </span>
                </div>

            </div>
        </article>
    );
}