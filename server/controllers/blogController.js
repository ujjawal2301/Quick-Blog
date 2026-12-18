import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";
import cloudinary from "../configs/cloudinary.js";
import { Readable } from "stream";
import main from "../configs/gemini.js";
import wrapAsync from "../utils/wrapAsync.js";

export const addBlog = async (req, res) => {
    try {
        const { title, subTitle, description, category, isPublished } = JSON.parse(req.body.blog);
        const imageFile = req.file;

        if (!title || !description || !category || !imageFile) {
            return res.json({ success: false, message: "Missing required fields" })
        }

        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                { folder: "quickblog" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );

            Readable.from(imageFile.buffer).pipe(stream);
        });

        const image = result.secure_url;

        await Blog.create({ title, subTitle, description, category, image, isPublished, author: req.isAdmin ? null : req.user._id })
        res.json({ success: true, message: "Blog added Successfully" })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ isPublished: true })
        res.json({ success: true, blogs });
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const getBlogById = wrapAsync(async (req, res) => {
    const { blogId } = req.params;

    const blog = await Blog.findById(blogId)
        .populate("author", "name");

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    res.json({ success: true, blog });
});

export const deleteBlogById = wrapAsync(async (req, res) => {
    const { id } = req.body;
    const blog = await Blog.findById(id);
    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    if (!req.isAdmin && blog.author?.toString() !== req.user._id.toString()) {
        return res.status(403).json({
            success: false,
            message: "You are not authorized to delete this blog"
        });
    }

    await Blog.findByIdAndDelete(id);
    await Comment.deleteMany({ blog: id });

    res.json({
        success: true,
        message: "Blog deleted successfully"
    });
});


export const togglePublish = wrapAsync(async (req, res) => {
    const { id } = req.body;
    const blog = await Blog.findById(id);
    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found"
        });
    }

    const isBlogOwner = blog.author?.toString() === req.user?._id.toString();

    if (!req.isAdmin && !isBlogOwner) {
        return res.status(403).json({
            success: false,
            message: "Your are not authorized to modify this blog"
        });
    }

    blog.isPublished = !blog.isPublished;

    await blog.save();

    res.json({
        success: true,
        message: "Blog status updated"
    });
});

export const addComment = wrapAsync(async (req, res) => {
    const { blog, content } = req.body;

    if (!content?.trim()) {
        return res.status(400).json({
            success: false,
            message: "Comment cannot be empty"
        });
    }

    const comment = await Comment.create({
        blog,
        name: req.isAdmin ? "QuickBlog Admin" : req.user.name,
        content,
        isApproved: true
    });

    res.status(201).json({
        success: true,
        message: "Comment added successfully",
        comment
    });
});

export const getBlogComments = wrapAsync(async (req, res) => {
    const { blogId } = req.body;

    const comments = await Comment.find({
        blog: blogId
    }).sort({ createdAt: -1 });

    res.json({
        success: true,
        comments
    });
});

export const generateContent = async (req, res) => {
    try {
        const { prompt } = req.body;
        const content = await main(prompt + ' Generate a blog content for this topic in simple text format')
        res.json({ success: true, content });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export const getMyBlogs = wrapAsync(async (req, res) => {
    const blogs = await Blog.find({
        author: req.user._id
    }).sort({ createdAt: -1 });

    res.json({
        success: true,
        blogs
    });
});