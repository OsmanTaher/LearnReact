import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { cartItems } = useCart();

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0,
  );

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-black mb-8 text-gray-800 border-b pb-4">
          سلة المشتريات
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <span className="text-6xl mb-4 block">🛒</span>
            <p className="text-gray-500 text-xl mb-6 font-medium">
              السلة فارغة حالياً
            </p>
            <Link
              to="/"
              className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors"
            >
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b border-gray-50 pb-6 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-5">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-20 h-20 rounded-2xl object-cover bg-gray-100 border border-gray-200"
                    />
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 font-medium mt-1">
                        ${item.price} × {item.qty}
                      </p>
                    </div>
                  </div>
                  <p className="font-black text-xl text-indigo-600">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t-2 border-gray-100 flex justify-between items-center bg-gray-50 p-6 rounded-2xl">
              <span className="text-xl font-bold text-gray-700">الإجمالي:</span>
              <span className="text-3xl font-black text-indigo-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
