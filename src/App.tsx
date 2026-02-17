import { useState } from "react";
import { useGetAllProductsQuery, useGetProductsByCategoryQuery,type Product } from "./productsAPI";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cart from "./components/Cart";
import ProductDetail from "./components/ProductDetail";

interface CartItem extends Product {
  quantity: number;
}

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const productsPerPage = 8;

  const { data: allProducts = [], isLoading: allLoading } = useGetAllProductsQuery(undefined, {
    skip : activeCategory !== null,
  });

  const { data: categoryProducts = [], isLoading: categoryLoading } = useGetProductsByCategoryQuery(
    activeCategory!,
    { skip: activeCategory === null }
  );

  const products = activeCategory === null ? allProducts : categoryProducts;
  const loading = allLoading || categoryLoading;

  const filterByCategory = (categoryId: number | null) => {
    setActiveCategory(categoryId);
    setCurrentPage(1);
  };

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQty = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const decreaseQty = (id: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;
  const currentItems = products.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar cartCount={totalCartItems} onCartClick={() => setIsCartOpen(true)} />
      <Hero />

      <main id="products" className="max-w-7xl mx-auto py-10 sm:py-16 md:py-20 px-3 sm:px-4 md:px-6">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          <button
            onClick={() => filterByCategory(null)}
            className={`px-6 py-2 font-bold text-[10px] border-2 ${activeCategory === null ? "bg-black text-white" : "border-gray-200"}`}
          >
            ALL
          </button>
          <button
            onClick={() => filterByCategory(1)}
            className={`px-6 py-2 font-bold text-[10px] border-2 ${activeCategory === 1 ? "bg-black text-white" : "border-gray-200"}`}
          >
            CLOTHING
          </button>
          <button
            onClick={() => filterByCategory(2)}
            className={`px-6 py-2 font-bold text-[10px] border-2 ${activeCategory === 2 ? "bg-black text-white" : "border-gray-200"}`}
          >
            ELECTRONICS
          </button>
          <button
            onClick={() => filterByCategory(3)}
            className={`px-6 py-2 font-bold text-[10px] border-2 ${activeCategory === 3 ? "bg-black text-white" : "border-gray-200"}`}
          >
            FURNITURE
          </button>
          <button
            onClick={() => filterByCategory(4)}
            className={`px-6 py-2 font-bold text-[10px] border-2 ${activeCategory === 4 ? "bg-black text-white" : "border-gray-200"}`}
          >
            SHOES
          </button>
        </div>

        {loading ? (
          <p className="text-center font-bold animate-pulse">LOADING PRODUCTS...</p>
        ) : products.length === 0 ? (
          <p className="text-center font-bold text-gray-500">No products found</p>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-10">
              {currentItems.map((item) => (
                <div key={item.id} className="bg-white border hover:shadow-xl transition-all p-4 group">
                  <div
                    className="aspect-square overflow-hidden bg-gray-50 mb-4 flex items-center justify-center cursor-pointer"
                    onClick={() => setSelectedProduct(item)}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-110 transition duration-500"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop";
                      }}
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] sm:text-[10px] text-blue-600 font-bold uppercase">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-xs sm:text-sm text-gray-800 truncate">{item.title}</h4>
                    <p className="text-base sm:text-lg font-black">${item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 sm:mt-16 flex justify-center gap-2 flex-wrap">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrentPage(i + 1);
                      scrollTo({ top: 700, behavior: "smooth" });
                    }}
                    className={`w-10 h-10 font-bold border ${currentPage === i + 1 ? "bg-black text-white" : "bg-white"}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      <Cart
        isCartOpen={isCartOpen}
        cartItems={cartItems}
        totalPrice={totalPrice}
        onClose={() => setIsCartOpen(false)}
        onIncrease={increaseQty}
        onDecrease={decreaseQty}
        onRemove={removeFromCart}
      />
    </div>
  );
}

export default App;