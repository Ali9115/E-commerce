import { ShoppingCart } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

const Navbar = ({ cartCount, onCartClick }: NavbarProps) => {
  return (
    <nav className="flex justify-between items-center px-4 sm:px-6 md:px-8 py-4 sm:py-5 bg-white shadow-sm sticky top-0 z-50">
      <h1 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-gray-900">
        VIBE<span className="text-blue-600">STORE</span>
      </h1>

      <div className="flex items-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm font-medium uppercase tracking-wider">
        <a href="/" className="hover:text-blue-600 transition">
          Home
        </a>
        <a href="#products" className="hover:text-blue-600 transition">
          Shop
        </a>
        <a href="#" className="hover:text-blue-600 transition">
          Contact
        </a>

        <div className="relative cursor-pointer" onClick={onCartClick}>
          <ShoppingCart size={20} className="text-gray-700" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
