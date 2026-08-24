import React from "react";

const ProductCard = ({ elem , deletepro }) => {
  return (
    <div className="w-full sm:w-[48%] md:w-[31%] lg:w-[23%] xl:w-[18%]">
      <div className="w-full h-[400px] border-2 flex flex-col gap-3 p-3 rounded-2xl">
        {/* Image */}
        <div className="h-56 w-full shrink-0">
          <img
            className="rounded-2xl h-full w-full object-cover"
            src={elem.image}
            alt={elem.title}
          />
        </div>

        {/* Product Details */}
        <div className="text-lg flex-1 overflow-hidden">
          <p className="line-clamp-1">{elem.title}</p>
          <p className="text-green-600">${elem.price}</p>
          <p>{elem.category}</p>
        </div>

        {/* Button */}
        <button onClick={(()=>deletepro(elem.id))} 
         className="bg-red-700 text-white rounded-2xl p-2">
          Remove
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
