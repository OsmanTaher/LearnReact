import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50 flex justify-between items-center px-10">
      <Link
        to="/"
        className="text-2xl font-black text-indigo-600 tracking-tight"
      >
        Istabric Store
      </Link>

      <Link
        to="/cart"
        className="relative p-3 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"
      >
        <span className="text-xl">🛒</span>
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold border-2 border-white shadow-sm">
            {totalItems}
          </span>
        )}
      </Link>
    </nav>
  );
};

export default Header;
