import { Route, Routes } from 'react-router-dom'
import Home from './pages/Bai7/Home'
import About from './pages/Bai7/About'
import NotFound from './pages/Bai7/NotFound'

export default function Bai7() {
    return (
        <div className='flex'>
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='*' element={<NotFound/>}/>
            </Routes>
        </div>
  )
}