import { Route, Routes, Navigate } from 'react-router-dom'
import BlogLayout from './pages/Bai5/BlogLayout'
import Posts from './pages/Bai5/Posts'
import PostDetail from './pages/Bai5/PostDetail'

export default function Bai5() {
  return (
    <div>
        <Routes>
            <Route path="/" element={<Navigate to="/blog" replace />} />
            <Route path="/blog" element={<BlogLayout />}>
                <Route path="/blog/posts" element={<Posts />}/>
                <Route path="/blog/posts/:id" element={<PostDetail />}/>
            </Route>
        </Routes>
    </div>
  )
}
