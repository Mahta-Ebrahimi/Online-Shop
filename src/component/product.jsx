import { AiOutlineHeart,AiFillHeart  } from 'react-icons/ai';import { useState } from "react";
const Product = ({ image, model, description, price,onAddToBasket }) => {
   const [favorite, setFavorite] = useState(false);
  return (
    <div className="w-64 h-[400px] bg-white shadow-lg rounded-2xl flex flex-col m-4">

      <button
        onClick={() => setFavorite(!favorite)}
        
        className="absolute p-1 m-2 bg-white rounded-full shadow hover:bg-gray-100"
      >
        {favorite ? (
          <AiFillHeart size={22} className="text-red-500" />
        ) : (
          <AiOutlineHeart size={22} className="text-gray-600" />
        )}
      </button>
      
      {/* Image */}
      <div className="h-40 w-full flex items-center justify-center overflow-hidden bg-gray-100 pt-4">
        <img src={image} alt={model} className="h-full object-cover" />
      </div>
      {/* Content */}
      <div className="flex flex-col justify-between flex-grow p-4 bg-slate-100 overflow-hidden">
        <h2 className="font-bold  line-clamp-2 text-m mb-2 h-12 overflow-hidden">{model}</h2>
        <p className="text-sm line-clamp-1 h-10 overflow-hidden">{description}</p>
        <p className="font-bold mt-2">Rp {price}</p>
        <button
          onClick={() => onAddToBasket({ image, model, description, price })}
          className="mt-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-lg"
        >
          Add to Basket
        </button>
      </div>
    </div>
  );
};
 
export default Product;   
