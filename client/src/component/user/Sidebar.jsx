import { NavLink } from 'react-router-dom';
import { assets } from '../../assets/assets';

export default function Sidebar() {
    return (
        <aside className="w-16 md:w-64 shrink-0 h-full bg-white border-r border-gray-200 overflow-y-auto pt-6">
            <NavLink
                end
                to="/user"
                className={({ isActive }) => `flex items-center gap-3 py-3.5 px-3 md:px-9 cursor-pointer ${isActive ? "bg-primary/10 border-r-4 border-primary" : ""}`}
            >
                <img src={assets.home_icon} alt="" className="w-5 shrink-0" />
                <p className="hidden md:inline-block">Dashboard</p>
            </NavLink>

            <NavLink
                to="/user/create-blog"
                className={({ isActive }) => `flex items-center gap-3 py-3.5 px-3 md:px-9 cursor-pointer ${isActive ? "bg-primary/10 border-r-4 border-primary" : ""}`}
            >
                <img src={assets.add_icon} alt="" className="w-5 shrink-0" />
                <p className="hidden md:inline-block">Create Blog</p>
            </NavLink>
        </aside>
    );
}