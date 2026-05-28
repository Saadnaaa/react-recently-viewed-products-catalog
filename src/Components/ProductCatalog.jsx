import React, { useEffect, useState } from "react";

const products = [
  { name: "Laptop", icon: "💻" },
  { name: "Phone", icon: "📱" },
  { name: "Headphones", icon: "🎧" },
  { name: "Camera", icon: "📷" },
];

const ProductCatalog = () => {
  const [recentlyViewedProducts, setRecentlyViewedProducts] = useState(
    () => JSON.parse(localStorage.getItem("recentlyViewedProducts")) || [],
  );

  useEffect(() => {
    localStorage.setItem(
      "recentlyViewedProducts",
      JSON.stringify(recentlyViewedProducts),
    );
  }, [recentlyViewedProducts]);

  const handleClick = (selectedProduct) => {
    if (recentlyViewedProducts.includes(selectedProduct)) return;
    setRecentlyViewedProducts((prev) => [...prev, selectedProduct]);
  };

  const clearRecentlyViewedProducts = () => {
    localStorage.removeItem("recentlyViewedProducts");
    setRecentlyViewedProducts([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start sm:items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-8 w-full max-w-xs sm:max-w-md lg:max-w-lg">
        {/* Header */}
        <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4 sm:mb-5">
          Product Catalog
        </p>

        {/* Product Buttons */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
          {products.map(({ name, icon }) => {
            const isViewed = recentlyViewedProducts.includes(name);
            return (
              <button
                key={name}
                onClick={() => handleClick(name)}
                disabled={isViewed}
                className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border text-sm font-medium transition-all
                  flex-1 basis-[calc(50%-4px)] sm:basis-[calc(50%-6px)] min-w-[120px]
                  ${
                    isViewed
                      ? "border-gray-100 bg-gray-50 text-gray-300 cursor-default"
                      : "border-gray-200 bg-gray-50 text-gray-800 hover:border-gray-400 hover:bg-white"
                  }`}
              >
                <span className="text-base sm:text-lg">{icon}</span>
                <span className="truncate">{name}</span>
              </button>
            );
          })}
        </div>

        <hr className="border-gray-100 mb-4 sm:mb-6" />

        {/* Browsing History Label */}
        <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-3">
          Browsing History
        </p>

        {/* History Pills */}
        <div className="min-h-12 mb-5">
          {recentlyViewedProducts.length === 0 ? (
            <p className="text-sm text-gray-400 py-2">
              Nothing viewed yet — tap a product above.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {recentlyViewedProducts.map((product, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-xs sm:text-sm font-medium text-gray-700"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                  {product}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Clear Button */}
        <div className="flex justify-end sm:justify-start">
          <button
            onClick={clearRecentlyViewedProducts}
            disabled={recentlyViewedProducts.length === 0}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-500 hover:border-gray-400 hover:text-gray-800 transition-all disabled:opacity-30 disabled:cursor-default w-full sm:w-auto justify-center sm:justify-start"
          >
            🗑 Clear History
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCatalog;
