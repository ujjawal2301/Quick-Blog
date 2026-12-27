import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import AdminLayout from './pages/admin/Layout'
import AdminDashboard from './pages/admin/Dasboard'
import AddBlog from './pages/admin/AddBlog'
import ListBlog from './pages/admin/Listblog'
import UserLogin from './pages/UserLogin'
import Register from './pages/Register'
import Login from './component/admin/Login'
import CreateBlog from './pages/CreateBlog'
import UserLayout from './pages/user/Layout'
import UserDashboard from './pages/user/Dashboard'
import 'quill/dist/quill.snow.css'
import { Toaster } from 'react-hot-toast'
import { useAppContext } from './context/AppContext'

function App() {
    const { adminToken, userToken } = useAppContext();

    return (
        <div>
            <Toaster />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/blog/:id' element={<Blog />} />
                <Route path='/login' element={<UserLogin />} />
                <Route path='/register' element={<Register />} />

                <Route path='/user' element={userToken ? <UserLayout /> : <UserLogin />}>
                    <Route index element={<UserDashboard />} />
                    <Route path='create-blog' element={<CreateBlog />} />
                </Route>

                <Route path='/admin' element={adminToken ? <AdminLayout /> : <Login />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path='addBlog' element={<AddBlog />} />
                    <Route path='listBlog' element={<ListBlog />} />
                </Route>
            </Routes>
        </div>
    )
}

export default App