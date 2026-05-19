import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import AddProduct from './pages/AddProduct'
import UpdateProduct from './pages/UpdateProduct'
import DeleteProduct from './pages/DeleteProduct'
import ViewProduct from './pages/ViewProduct'
import AllProducts from './pages/AllProducts'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<AllProducts />} />
        <Route path="products/add" element={<AddProduct />} />
        <Route path="products/update" element={<UpdateProduct />} />
        <Route path="products/delete" element={<DeleteProduct />} />
        <Route path="products/view" element={<ViewProduct />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
