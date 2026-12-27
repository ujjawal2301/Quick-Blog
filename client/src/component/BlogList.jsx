import { useState } from "react";
import { motion } from "motion/react";
import { blogCategories } from "../assets/assets";
import BlogCard from "./BlogCard";
import { useAppContext } from "../context/AppContext";

export default function BlogList() {
    const [menu, setMenu] = useState("All");
    const { blogs, input } = useAppContext();

    const filteredBlogs = blogs.filter((blog) => {
        const matchesCategory = menu === "All" || blog.category === menu;

        const searchTerm = input.toLowerCase();
        const matchesSearch =
            blog.title.toLowerCase().includes(searchTerm) ||
            blog.category.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    return (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-4 pb-20">

            {/* Category Navigation */}
            <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10 overflow-x-auto pb-3 scrollbar-hide">

                {blogCategories.map((item) => (
                    <button
                        key={item}
                        onClick={() => setMenu(item)}
                        className={`relative shrink-0 px-5 py-2 rounded-full text-sm sm:text-base transition-colors cursor-pointer ${
                            menu === item
                                ? "text-white"
                                : "text-gray-500 hover:text-primary"
                        }`}
                    >
                        {menu === item && (
                            <motion.span
                                layoutId="category-pill"
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 30
                                }}
                                className="absolute inset-0 bg-primary rounded-full"
                            />
                        )}

                        <span className="relative z-10">{item}</span>
                    </button>
                ))}

            </div>

            {/* Blog Grid */}
            {filteredBlogs.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">

                    {filteredBlogs.map((blog) => (
                        <BlogCard key={blog._id} blog={blog} />
                    ))}

                </div>
            ) : (
                <div className="text-center py-20">
                    <h3 className="text-xl font-semibold text-gray-700">
                        No blogs found
                    </h3>
                    <p className="text-gray-500 mt-2 text-sm">
                        Try another search term or select a different category.
                    </p>
                </div>
            )}

        </section>
    );
}