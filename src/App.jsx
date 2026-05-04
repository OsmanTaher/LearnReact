import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import ProductsList from './components/ProductsList';
import CartPage from './pages/CartPage';
import TestPage from './pages/TestPage';

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<ProductsList />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/test" element={<TestPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;