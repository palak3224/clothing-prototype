import React from 'react';

const AnimeProductSection = () => {
  const products = [
    {
      id: 1,
      name: "Oversized Anime T-shirts for Men and Women - Naruto",
      image: "https://www.mydesignation.com/cdn/shop/files/roudram-3d-puff-print-103382.jpg?v=1741238380",
      originalPrice: "Rs.1,499.00",
      discountedPrice: "Rs.699.00",
      brand: "FUNKY MONKEY"
    },
    {
      id: 2,
      name: "Oversized Anime T-shirts for Men and Women - Goku",
      image: "https://images-platform.99static.com//GYoGdt0N01tWhkRpWdlg0oScVn0=/0x0:1772x1772/fit-in/500x500/99designs-contests-attachments/92/92570/attachment_92570022",
      originalPrice: "Rs.1,499.00",
      discountedPrice: "Rs.699.00",
      brand: "FUNKY MONKEY"
    },
    {
      id: 3,
      name: "Oversized Anime T-shirts for Men and Women",
      image: "https://bluorng.com/cdn/shop/files/b6b65y56.jpg?v=1756905223&width=533",
      originalPrice: "Rs.1,499.00",
      discountedPrice: "Rs.699.00",
      brand: "FUNKY MONKEY"
    }
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Section - Hero Image */}
          <div className="relative">
            <img 
              src="https://m.media-amazon.com/images/I/81acgvDKl+L._UY1100_.jpg"
              alt="Anime T-shirt Model"
              className="w-full h-[500px] object-cover  -lg"
            />
            
            {/* Sale Badge */}
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1   text-sm font-bold">
              SALE
            </div>
          </div>

          {/* Right Section - Products Grid */}
          <div className="space-y-6">
            <div className="text-right mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Anime</h2>
              <div className="w-16 h-1 bg-gray-300 ml-auto mt-2"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {products.map((product) => (
                <div key={product.id} className="border border-gray-200  -lg p-4 relative">
                  {/* Sale Badge */}
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1   z-10">
                    SALE
                  </div>
                  
                  {/* Product Image */}
                  <div className="w-full h-48 mb-4">
                    <img 
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover  "
                    />
                  </div>

                  {/* Product Details */}
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">{product.brand}</p>
                    <h3 className="text-sm font-medium text-gray-800 mb-2">
                      {product.name}
                    </h3>
                    
                    {/* Pricing */}
                    <div className="flex justify-center items-center space-x-2">
                      <span className="text-lg font-semibold text-red-500">{product.discountedPrice}</span>
                      <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-6">
              <button className="bg-gray-800 text-white px-6 py-2 ">
                View All Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeProductSection;