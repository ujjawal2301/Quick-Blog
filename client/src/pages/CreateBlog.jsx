import { useEffect, useRef, useState } from "react";
import { assets, blogCategories } from "../assets/assets";
import Quill from 'quill'
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { parse } from 'marked'

export default function CreateBlog() {
    const { axios } = useAppContext()
    const [isAdding, setIsAdding] = useState(false);
    const [loading, setloading] = useState(false);

    const editorRef = useRef(null);
    const quillRef = useRef(null);

    const [image, setImage] = useState(false);
    const [title, setTitle] = useState('');
    const [subTitle, setSubTitle] = useState('');
    const [category, setCategory] = useState('Startup');
    const [isPublished, setIsPublished] = useState(false);

    const generateContent = async () => {
        if (!title) return toast.error('Please enter a title')

        try {
            setloading(true);
            const { data } = await axios.post('/api/blog/generate', { prompt: title })

            if (data.success) {
                quillRef.current.root.innerHTML = parse(data.content)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        } finally {
            setloading(false)
        }
    }

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            setIsAdding(true)

            const blog = {
                title, subTitle, description: quillRef.current.root.innerHTML,
                category, isPublished
            }

            const formData = new FormData();
            formData.append('blog', JSON.stringify(blog))
            formData.append('image', image)

            const { data } = await axios.post('/api/blog/add', formData);
            if (data.success) {
                toast.success(data.message);
                setImage(false)
                setTitle('')
                quillRef.current.root.innerHTML = ''
                setCategory('Startup')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        } finally {
            setIsAdding(false);
        }
    }

    useEffect(() => {
        if (!quillRef.current && editorRef.current) {
            quillRef.current = new Quill(editorRef.current, { theme: 'snow' })
        }
    }, [])

    return (
        <div className="min-h-full bg-blue-50/50 px-4 sm:px-8 py-8 md:py-10">

            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
                        Create Your Blog
                    </h1>
                    <p className="text-gray-500 mt-3">
                        Share your thoughts, ideas, and stories with the world.
                    </p>
                </div>

                <form onSubmit={onSubmitHandler}>
                    <div className="bg-white w-full p-5 sm:p-8 md:p-10 shadow-sm border border-gray-100 rounded-2xl">

                        <p className="font-medium text-gray-700">Upload Thumbnail</p>
                        <label htmlFor="image">
                            <img
                                src={!image ? assets.upload_area : URL.createObjectURL(image)}
                                alt="Upload thumbnail"
                                className="mt-3 h-20 rounded-lg cursor-pointer object-cover"
                            />
                            <input
                                onChange={(e) => setImage(e.target.files[0])}
                                type="file"
                                id="image"
                                accept="image/*"
                                hidden
                                required
                            />
                        </label>

                        <p className="mt-6 font-medium text-gray-700">Blog title</p>
                        <input
                            type="text"
                            placeholder="Enter your blog title"
                            required
                            className="w-full mt-2 p-3 border border-gray-300 outline-none rounded-lg focus:border-primary"
                            onChange={(e) => setTitle(e.target.value)}
                            value={title}
                        />

                        <p className="mt-5 font-medium text-gray-700">Sub title</p>
                        <input
                            type="text"
                            placeholder="Enter a short subtitle"
                            required
                            className="w-full mt-2 p-3 border border-gray-300 outline-none rounded-lg focus:border-primary"
                            onChange={(e) => setSubTitle(e.target.value)}
                            value={subTitle}
                        />

                        <p className="mt-5 font-medium text-gray-700">Blog Description</p>

                        <div className="w-full mt-2">
                            <div
                                ref={editorRef}
                                className="border border-gray-300 rounded-lg overflow-hidden [&_.ql-toolbar]:border-0 [&_.ql-toolbar]:border-b [&_.ql-toolbar]:border-gray-300 [&_.ql-container]:border-0 [&_.ql-editor]:min-h-[220px]"
                            ></div>

                            {loading && (
                                <div className="flex items-center justify-center py-4">
                                    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
                                </div>
                            )}

                            <div className="flex justify-end mt-3">
                                <button
                                    disabled={loading}
                                    type="button"
                                    onClick={generateContent}
                                    className="text-xs text-white bg-black/70 px-4 py-2 rounded hover:bg-black cursor-pointer disabled:opacity-60"
                                >
                                    {loading ? 'Fetching...' : 'Generate with AI'}
                                </button>
                            </div>
                        </div>

                        <p className="mt-5 font-medium text-gray-700">Blog category</p>
                        <select
                            name="category"
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className="mt-2 px-4 py-3 border border-gray-300 outline-none rounded-lg text-gray-600"
                        >
                            {blogCategories.map((item, index) => (
                                <option value={item} key={index}>{item}</option>
                            ))}
                        </select>

                        <div className="flex items-center gap-3 mt-6">
                            <input
                                type="checkbox"
                                id="publish"
                                checked={isPublished}
                                onChange={(e) => setIsPublished(e.target.checked)}
                                className="w-4 h-4 accent-primary cursor-pointer"
                            />
                            <label htmlFor="publish" className="text-sm cursor-pointer text-gray-700">
                                Publish Now
                            </label>
                        </div>

                        <button
                            disabled={isAdding}
                            type="submit"
                            className="mt-7 px-8 py-3 bg-primary text-white rounded-lg cursor-pointer text-sm disabled:opacity-60"
                        >
                            {isAdding ? 'Publishing...' : 'Create Blog'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}