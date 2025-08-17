import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';
import StartNav from './component/Navbar/StartNav';
import Home from './component/Home/Home';
import Products from './component/Allproduct/Products';
import Cart from './component/CartShoping/Cart';
import CartLove from './component/MyFavorites/CartLove';
import ShowDetails from './component/ShowDetails/ShowDetails';
import { useContext } from 'react';
import { ThemeContext } from './component/Navbar/ThemeContext/ThemeContext';
import LoginForm from './component/FormProfile/Pages/LoginForm/LoginForm';
import RegisterForm from './component/FormProfile/Pages/Register Form/RegisterForm';
import Profile from './component/FormProfile/Pages/Profile/Profile';
// ✅ الجديد
import Checkout from './component/Checkout/Checkout';
import OrderConfirmation from './component/Checkout/OrderConfirmation/OrderConfirmation';


function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <StartNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/cartlove" element={<CartLove />} />
        <Route path="/product/:id" element={<ShowDetails />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout" element={<Checkout />} /> {/* ✅ ده الجديد */}
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
        </Routes>
    </div>
  );
}

export default App;
