import { useQuery } from '@tanstack/react-query';

const App = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['products'], 
    queryFn: () => 
      fetch('https://dummyjson.com/products').then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      }),
  });

  if (isLoading) return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      <p className="ml-3 text-indigo-600 font-medium">جاري جلب المنتجات...</p>
    </div>
  );

  if (error) return (
    <div className="text-red-500 text-center mt-10 p-4 bg-red-50 rounded-lg mx-auto max-w-md border border-red-200">
      حدث خطأ أثناء تحميل البيانات: {error.message}
    </div>
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-gray-900">متجر المنتجات (TanStack Query)</h1>
        <p className="text-gray-600 mt-2">بيانات حقيقية من DummyJSON API</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {data.products.map(product => (
          <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
            <img 
              src={product.thumbnail} 
              alt={product.title} 
              className="w-full h-48 object-cover bg-gray-200"
            />
            <div className="p-4">
              <h2 className="font-bold text-lg text-gray-800 mb-1">{product.title}</h2>
              <p className="text-sm text-gray-500 line-clamp-2 mb-3">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-indigo-600 font-bold text-xl">${product.price}</span>
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                  {product.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;