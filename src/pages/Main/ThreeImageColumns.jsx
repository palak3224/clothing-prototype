import React from "react";

export default function ThreeImageColumns() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {/* Column 1 */}
      <div className="bg-black flex justify-center items-center p-4 rounded-lg">
        <div className="w-full h-full flex justify-center items-center">
          <img
            src="https://mikecrawatpresets.com/cdn/shop/files/MCP05447_1024x1024.jpg?v=1704555188"
            alt="Column 1"
            className="object-cover rounded-lg"
          />
        </div>
      </div>

      {/* Column 2 */}
      <div className="bg-black flex justify-center items-center p-4 rounded-lg">
        <div className="w-full h-full flex justify-center items-center">
          <img
            src="https://m.media-amazon.com/images/I/816eeT--CVL._UY1100_.jpg"
            alt="Column 2"
            className="object-fit rounded-lg"
          />
        </div>
      </div>

      {/* Column 3 */}
      <div className="bg-black flex justify-center items-center p-4 rounded-lg">
        <div className="w-full h-full flex justify-center items-center">
          <img
            src="https://www.teez.in/cdn/shop/products/2_88b6dfdf-d763-42c9-81b5-b299b71b72d9_large.jpg?v=1608612361"
            alt="Column 3"
            className="object-fit rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
