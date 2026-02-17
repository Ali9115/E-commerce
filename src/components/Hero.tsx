const Hero = () => {
  return (
    <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] flex items-center justify-center">
      <img
        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070"
        alt="Clothing Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative text-center text-white px-4 sm:px-8">
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 sm:mb-6">
          NEW ARRIVALS
        </h2>
        <a
          href="#products"
          className="inline-block bg-white text-black px-6 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-bold rounded-sm hover:bg-blue-600 hover:text-white transition-all uppercase"
        >
          Explore Products
        </a>
      </div>
    </div>
  );
};

export default Hero;
