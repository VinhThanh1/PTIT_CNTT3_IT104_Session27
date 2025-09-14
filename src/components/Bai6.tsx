import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Bai6/Home'
import Product from './pages/Bai6/Product'
import Detail from './pages/Bai6/Detail'

export default function Bai6() {
  return (
    <div>
      <nav className='flex gap-5'>
        <NavLink to={'/'}
          className={({isActive}) => isActive ? "bg-danger text-white px-4 py-2 rounded" : "px-4 py-2"}>
          Home
        </NavLink>
        <NavLink to={'/product'} className={({isActive}) => isActive ? "bg-danger text-white px-4 py-2 rounded" : "px-4 py-2"}>
          Product
        </NavLink>
        <NavLink to={'/detail'} className={({isActive}) => isActive ? "bg-danger text-white px-4 py-2 rounded" : "px-4 py-2"}>
          Detail
        </NavLink>
      </nav>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/detail' element={<Detail/>}/>
      </Routes>
    </div>
  )
}
