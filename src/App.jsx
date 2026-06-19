import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import Users from './pages/Users';
import Orders from './pages/Orders';
import AddProduct from './pages/AddProduct';
import AddUser from './pages/AddUser';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/users" element={<Users />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/add-product" element={<AddProduct />} />
      <Route path="/add-user" element={<AddUser />} />
    </Routes>
  );
}
