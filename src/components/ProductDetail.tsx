interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  description?: string;
}

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductDetail = ({
  product,
  onClose,
  onAddToCart,
}: ProductDetailProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose} />
      <div className="relative bg-white w-full max-w-3xl mx-auto flex flex-col sm:flex-row shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-400 hover:text-black text-2xl font-bold z-10"
        >
          ✕
        </button>

        <div className="w-full sm:w-1/2 bg-gray-100 flex items-center justify-center p-8 min-h-65 sm:min-h-100">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-64 sm:max-h-80 max-w-full object-contain"
          />
        </div>

        <div className="w-full sm:w-1/2 bg-white p-6 sm:p-10 flex flex-col justify-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
            {product.title}
          </h2>
          <div className="w-10 h-0.5 bg-black mb-4" />

          <p className="text-xs font-bold uppercase text-gray-700 mb-1 underline">
            Description
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            {product.description ||
              "A premium quality product crafted with care. Perfect for everyday wear and built to last."}
          </p>

          <div className="inline-block bg-red-200 text-gray-900 font-bold text-base px-4 py-2 mb-6 w-fit">
            ${product.price}
          </div>
          <button
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="w-full border-2 border-black text-black py-3 font-bold uppercase text-sm hover:bg-black hover:text-white transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
