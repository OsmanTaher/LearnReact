import { useQuery } from "@tanstack/react-query";
import { useCart } from "../context/CartContext";

const ProductsList = () => {
  const { addToCart } = useCart();

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: () =>
      fetch("https://dummyjson.com/products?limit=12").then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      }),
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center min-h-[80vh]">
        <p className="text-indigo-600 font-bold text-xl animate-pulse">
          جاري تحميل المنتجات...
        </p>
      </div>
    );

  if (error)
    return (
      <div className="text-red-500 text-center mt-10">
        حدث خطأ: {error.message}
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {data.products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all p-4 flex flex-col justify-between"
          >
            <div>
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-cover rounded-xl mb-4 bg-gray-100"
              />
              <h2 className="font-bold text-lg text-gray-800 truncate">
                {product.title}
              </h2>
              <p className="text-gray-500 text-sm line-clamp-2 mt-1">
                {product.description}
              </p>
            </div>

            <div className="mt-5">
              <span className="text-indigo-600 font-black text-2xl block mb-3">
                ${product.price}
              </span>
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-indigo-600 text-white py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-colors active:scale-95 shadow-md shadow-indigo-200"
              >
                أضف إلى السلة
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;
