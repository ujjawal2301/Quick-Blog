import express from 'express';
import {
    adminLogin,
    getAllBlogsAdmin,
    getDashboard
} from '../controllers/adminController.js';

import adminAuth from '../middleware/adminAuth.js';

const adminRouter = express.Router();

adminRouter.post("/login", adminLogin);
adminRouter.get("/blogs", adminAuth, getAllBlogsAdmin);
adminRouter.get("/dashboard", adminAuth, getDashboard);

export default adminRouter;